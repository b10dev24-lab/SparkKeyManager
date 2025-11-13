import UserProfileCard from "../UserProfileCard";

export default function UserProfileCardExample() {
  return (
    <div className="p-6 bg-background">
      <UserProfileCard
        username="johndoe"
        userId="usr_abc123xyz"
        hwid="HWID-1234-5678-90AB-CDEF"
        badges={["Premium", "Verified", "Supporter"]}
        role="user"
      />
    </div>
  );
}
