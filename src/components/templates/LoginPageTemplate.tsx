import Navigation from "../molecules/Navigation";
import LoginForm from "../organisms/LoginForm";

const LoginPageTemplate = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      <Navigation />
      <main className="flex items-center justify-center py-20 px-6">
        <div className="bg-white p-8 rounded-2xl shadow-xl">
          <LoginForm />
        </div>
      </main>
    </div>
  );
};

export default LoginPageTemplate;
