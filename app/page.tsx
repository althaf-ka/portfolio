import { GitHubActivity } from "./_components/github-activity";
import { ProfileHeader } from "./_components/profile-header";
import { Stack } from "./_components/stack";
import { Projects } from "./_components/projects";

export default function Home() {
  return (
    <>
      <ProfileHeader />
      <Stack />
      <Projects />
      <GitHubActivity />
    </>
  );
}
