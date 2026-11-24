import { redirect, ActionFunctionArgs } from "react-router";
import AuthForm, { TAuthActionData } from "@/components/AuthForm";
import { signIn, jwtLogin } from "@/util/auth";

export default function LoginPage() {
  return (
    <AuthForm
      title="Anmelden"
      submitText="Anmelden"
      switchText="Noch kein Konto?"
      switchLink="/register"
      switchLinkText="Registrieren"
    />
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export async function action({ request, params }: ActionFunctionArgs): Promise<TAuthActionData | Response> {
  const formData = await request.formData();
  const email = formData.get("email")?.toString() ?? "";
  const password = formData.get("password")?.toString() ?? "";

  // try {
  //   await signIn(email, password);
  // } catch {
  //   return { error: "E-Mail oder Passwort ist falsch." };
  // }
  // return redirect("/");

  try {
    const data = await jwtLogin(email, password);
  } catch (error) {
    return { error: error instanceof Error ? error.message : "JWT Anmeldung fehlgeschlagen." };
  }
  return redirect("/");
}
