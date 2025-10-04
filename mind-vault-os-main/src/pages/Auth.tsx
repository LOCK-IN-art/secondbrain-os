import { Auth as SupabaseAuth } from "@supabase/auth-ui-react";
import { ThemeSupa } from "@supabase/auth-ui-shared";
import { supabase } from "@/integrations/supabase/client";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Brain } from "lucide-react";

const Auth = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is already logged in
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        navigate("/dashboard");
      }
    });

    // Listen for auth state changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "SIGNED_IN" && session) {
        navigate("/dashboard");
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse delay-700" />
      </div>

      <div className="w-full max-w-md px-8 relative z-10">
        <div className="mb-8 text-center animate-fade-in">
          <div className="inline-flex items-center justify-center w-16 h-16 mb-4 rounded-xl bg-card border-2 border-primary shadow-glow">
            <Brain className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            SecondBrain OS
          </h1>
          <p className="text-muted-foreground">Your AI-powered memory system</p>
        </div>

        <div className="bg-card border border-border/50 rounded-2xl p-8 shadow-glow-lg backdrop-blur-sm animate-slide-up">
          <SupabaseAuth
            supabaseClient={supabase}
            appearance={{
              theme: ThemeSupa,
              variables: {
                default: {
                  colors: {
                    brand: "hsl(180 100% 50%)",
                    brandAccent: "hsl(180 100% 40%)",
                    inputBackground: "hsl(220 18% 12%)",
                    inputBorder: "hsl(180 30% 20%)",
                    inputBorderFocus: "hsl(180 100% 50%)",
                    inputBorderHover: "hsl(180 100% 40%)",
                    inputText: "hsl(180 100% 95%)",
                  },
                  borderWidths: {
                    buttonBorderWidth: "1px",
                    inputBorderWidth: "1px",
                  },
                  radii: {
                    borderRadiusButton: "0.75rem",
                    buttonBorderRadius: "0.75rem",
                    inputBorderRadius: "0.75rem",
                  },
                },
              },
              className: {
                container: "space-y-4",
                button: "!bg-primary !text-primary-foreground hover:!shadow-glow transition-all",
                input: "!bg-input !border-border focus:!border-primary focus:!shadow-glow",
              },
            }}
            providers={[]}
            redirectTo={`${window.location.origin}/dashboard`}
          />
        </div>

        <p className="mt-6 text-center text-sm text-muted-foreground animate-fade-in delay-300">
          Capture. Remember. Recall. Instantly.
        </p>
      </div>
    </div>
  );
};

export default Auth;
