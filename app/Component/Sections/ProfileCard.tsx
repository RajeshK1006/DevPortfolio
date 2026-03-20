import Image from "next/image";

type ProfileCardProps = {
  name: string;
  description: string;
  image: string;
  socials: {
    icon: React.ReactNode;
    link: string;
  }[];
};

export default function ProfileCard({
  name,
  description,
  image,
  socials,
}: ProfileCardProps) {
  return (
    <div className="w-[360px] bg-neutral-200 rounded-2xl p-6 text-center relative">
      {/* Image */}
      <div className="rounded-xl overflow-hidden">
        <Image
          src={image}
          alt={name}
          width={300}
          height={300}
          className="object-cover"
        />
      </div>

      {/* Name */}
      <h2 className="text-xl font-bold mt-4 text-black">{name}</h2>

      {/* Center Icon */}
      <div className="flex justify-center mt-3">
        <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-white">
          🔥
        </div>
      </div>

      {/* Description */}
      <p className="text-sm text-gray-600 mt-4">{description}</p>

      {/* Social Links */}
      <div className="flex justify-center gap-4 mt-6 text-orange-500">
        {socials.map((item, index) => (
          <a key={index} href={item.link}>
            {item.icon}
          </a>
        ))}
      </div>
    </div>
  );
}
