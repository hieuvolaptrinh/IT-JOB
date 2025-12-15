import ProfilePage from "@/pages/user/profile.page";

export default function Page({ params }: { params: { userId: string } }) {
  return <ProfilePage userId={params.userId} />;
}
