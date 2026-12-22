import { redirect, ActionFunctionArgs } from "react-router";
import AuthForm, { TAuthActionData } from "@/components/AuthForm";
import { jwtSignUp } from "@/util/auth";

export default function RegisterPage() {
  return (
    <AuthForm
      title="Registrieren"
      submitText="Registrieren"
      switchText="Schon ein Konto?"
      switchLink="/login"
      switchLinkText="Anmelden"
    />
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export async function action({ request, params }: ActionFunctionArgs): Promise<TAuthActionData | Response> {
  const formData = await request.formData();
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  try {
    const data = await jwtSignUp(email, password);
    console.log(data);
  } catch (error) {
    return { error: error instanceof Error ? error.message : "JWT Registrierung fehlgeschlagen." };
  }
  return redirect("/");
}
