import Image from "next/image";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { AnimatedTitle } from "./animated-title";
import { ProfileBio } from "./profile-bio";
import { profileConfig } from "@/config/profile";

export function ProfileHeader() {
  return (
    <div className="relative">
      {/* Banner Section */}
      <div className="relative w-auto h-40 sm:h-48 md:h-56 -mx-4 overflow-hidden border-b border-border/40">
        <Image
          src="/assets/banner.webp"
          alt="Profile Banner"
          fill
          priority
          className="object-cover"
        />
      </div>

      {/* Profile Section */}
      <div className="relative">
        <div className="absolute -top-14 sm:-top-16 md:-top-20">
          <Avatar className="size-28 sm:size-32 md:size-36 border-4 border-background bg-background">
            <AvatarImage src="/assets/profile.webp" alt={profileConfig.name} />
            <AvatarFallback className="text-2xl font-semibold">
              AK
            </AvatarFallback>
          </Avatar>
        </div>

        <div className="pt-16 md:pt-20 pb-4 flex flex-col items-start">
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
            {profileConfig.name}
          </h1>
          <AnimatedTitle />
          <ProfileBio />
        </div>
      </div>
    </div>
  );
}
