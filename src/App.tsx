import { useEffect, useState } from "react";
import { supabase } from "./lib/supabase";
import { CheckCircle2, LoaderCircle, XCircle } from "lucide-react";

function App() {
  const [status, setStatus] = useState<
    "loading" | "connected" | "error"
  >("loading");

  useEffect(() => {
    const checkConnection = async () => {
      try {
        const { error } = await supabase.auth.getSession();

        if (error) {
          throw error;
        }

        setStatus("connected");
      } catch (error) {
        console.error("Supabase connection error:", error);
        setStatus("error");
      }
    };

    checkConnection();
  }, []);

  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <div className="text-center">
        <h1 className="text-5xl font-bold tracking-tight">
          Music <span className="text-primary">Recap.</span>
        </h1>

        <p className="mt-4 text-zinc-400">
          Your music, your story.
        </p>

        <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-surface px-5 py-3 text-sm">
          {status === "loading" && (
            <>
              <LoaderCircle className="h-4 w-4 animate-spin" />
              Connecting to Supabase...
            </>
          )}

          {status === "connected" && (
            <>
              <CheckCircle2 className="h-4 w-4 text-primary" />
              Supabase successfully connected
            </>
          )}

          {status === "error" && (
            <>
              <XCircle className="h-4 w-4 text-red-500" />
              Supabase connection failed
            </>
          )}
        </div>
      </div>
    </main>
  );
}

export default App;
