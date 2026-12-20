import { NextRequest, NextResponse } from 'next/server';
import { requireBusinessAdmin } from '@/lib/adminAccess';
import { createSupabaseAdminClient } from '@/lib/supabaseAdmin';

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function POST(request: NextRequest, context: RouteContext) {
  const admin = await requireBusinessAdmin();
  const redirectUrl = new URL('/admin', request.url);
  redirectUrl.searchParams.set('tab', 'compliance');

  if (!admin.allowed) {
    redirectUrl.searchParams.set('deletionAction', 'denied');
    return NextResponse.redirect(redirectUrl, { status: 303 });
  }

  if (admin.role === 'support') {
    redirectUrl.searchParams.set('deletionAction', 'support_read_only');
    return NextResponse.redirect(redirectUrl, { status: 303 });
  }

  const { id } = await context.params;
  const requestId = id.trim();
  if (!isUuid(requestId)) {
    redirectUrl.searchParams.set('deletionAction', 'invalid');
    return NextResponse.redirect(redirectUrl, { status: 303 });
  }

  const supabaseAdmin = createSupabaseAdminClient();
  if (!supabaseAdmin) {
    redirectUrl.searchParams.set('deletionAction', 'missing_service_role');
    return NextResponse.redirect(redirectUrl, { status: 303 });
  }

  const formData = await request.formData();
  const adminNote = String(formData.get('adminNote') || '').trim();

  // Only the authorised worker can advance deletion. A concurrent phase
  // change or missing row must never produce a completion receipt.
  const { data, error } = await supabaseAdmin
    .from('account_deletion_requests')
    .update({
      reviewed_by: admin.userId,
      ...(adminNote ? { admin_notes: adminNote.slice(0, 1000) } : {}),
    })
    .eq('id', requestId)
    .in('status', ['pending', 'requires_admin_review'])
    .select('status')
    .maybeSingle();

  const reviewed = !error && (data?.status === 'pending' || data?.status === 'requires_admin_review');
  await recordAdminAction(supabaseAdmin, admin.userId, requestId, reviewed, adminNote);
  redirectUrl.searchParams.set('deletionAction', reviewed ? 'reviewed' : 'review_failed');
  return NextResponse.redirect(redirectUrl, { status: 303 });
}

async function recordAdminAction(
  supabaseAdmin: NonNullable<ReturnType<typeof createSupabaseAdminClient>>,
  adminUserId: string,
  requestId: string,
  reviewed: boolean,
  adminNote: string,
) {
  const { error } = await supabaseAdmin.from('admin_actions').insert({
    admin_user_id: adminUserId,
    target_type: 'deletion_request',
    target_id: requestId,
    action: 'review_account_deletion',
    status: reviewed ? 'succeeded' : 'failed',
    reason: reviewed ? null : 'review_failed',
    note: adminNote ? adminNote.slice(0, 1000) : null,
  });
  if (error) {
    console.warn('Deletion review admin_actions audit insert failed', error.message);
  }
}

function isUuid(value: string) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
}
