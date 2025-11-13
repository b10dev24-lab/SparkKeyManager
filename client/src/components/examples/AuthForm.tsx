import AuthForm from "../AuthForm";

export default function AuthFormExample() {
  return (
    <AuthForm onSubmit={(type, data) => console.log(`${type} submitted:`, data)} />
  );
}
