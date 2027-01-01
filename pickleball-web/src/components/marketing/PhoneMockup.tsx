import Image from 'next/image';

export function PhoneMockup({
  image,
  alt,
  className,
  priority = false,
}: {
  image: string;
  alt: string;
  className: string;
  priority?: boolean;
}) {
  return (
    <div className={className}>
      <div className="rounded-[2.4rem] border-[10px] border-[#101214] bg-[#101214] shadow-[0_30px_90px_rgba(16,18,20,0.28)]">
        <div className="overflow-hidden rounded-[1.75rem] bg-white">
          <Image src={image} alt={alt} width={1179} height={2556} priority={priority} className="h-auto w-full" sizes="(min-width: 1024px) 300px, 55vw" />
        </div>
      </div>
    </div>
  );
}
