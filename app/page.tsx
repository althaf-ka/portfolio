import { GitHubActivity } from "./_components/github-activity";
import { ProfileHeader } from "./_components/profile-header";
import { Stack } from "./_components/stack";
import { Projects } from "./_components/projects";
import { OpenSource } from "./_components/open-source";
import { Experience } from "./_components/experience/experience";

export default function Home() {
  return (
    <>
      <ProfileHeader />
      <Experience />
      <Projects />
      <GitHubActivity />
      <OpenSource />
      <Stack />
    </>
  );
}
