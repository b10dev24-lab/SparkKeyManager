import Header from "../Header";

export default function HeaderExample() {
  return (
    <Header
      user={{ username: "johndoe", coins: 125, avatar: undefined }}
      onLogin={() => console.log("Login clicked")}
      onLogout={() => console.log("Logout clicked")}
    />
  );
}
