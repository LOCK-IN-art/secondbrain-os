import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { User } from "@supabase/supabase-js";
import { Brain, Plus, Search, LogOut, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

const Dashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [noteContent, setNoteContent] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    // Check authentication
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        navigate("/auth");
        return;
      }
      setUser(session.user);
      setLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (!session) {
        navigate("/auth");
      } else {
        setUser(session.user);
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    navigate("/");
  };

  const handleSaveNote = async () => {
    if (!noteContent.trim()) {
      toast({
        title: "Empty note",
        description: "Please write something before saving.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Note saved",
      description: "Your thought has been captured to your SecondBrain.",
    });
    setNoteContent("");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-glow-pulse">
          <Brain className="w-12 h-12 text-primary" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/50 backdrop-blur-sm sticky top-0 z-50 bg-background/80">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-card border border-primary shadow-glow flex items-center justify-center">
              <Brain className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                SecondBrain OS
              </h1>
              <p className="text-xs text-muted-foreground">
                {user?.email}
              </p>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={handleSignOut}
            className="border-primary/30 hover:border-primary hover:shadow-glow"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Sign Out
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left: Capture Panel */}
          <div className="space-y-6">
            <div className="flex items-center gap-2 mb-4">
              <Plus className="w-5 h-5 text-primary" />
              <h2 className="text-2xl font-bold">Capture Thought</h2>
            </div>

            <Card className="p-6 bg-card border-primary/30 shadow-glow">
              <Textarea
                placeholder="Write your thoughts, ideas, or paste content here..."
                value={noteContent}
                onChange={(e) => setNoteContent(e.target.value)}
                className="min-h-[200px] bg-input border-border focus:border-primary focus:shadow-glow resize-none"
              />
              <div className="mt-4 flex gap-3">
                <Button
                  onClick={handleSaveNote}
                  className="flex-1 bg-primary text-primary-foreground hover:shadow-glow-lg"
                >
                  <Sparkles className="w-4 h-4 mr-2" />
                  Save & Analyze
                </Button>
              </div>
            </Card>

            {/* Notes list placeholder */}
            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-muted-foreground">Recent Notes</h3>
              <Card className="p-4 bg-card/50 border-border/30">
                <p className="text-sm text-muted-foreground text-center py-8">
                  Your captured thoughts will appear here
                </p>
              </Card>
            </div>
          </div>

          {/* Right: Chat/Recall Panel */}
          <div className="space-y-6">
            <div className="flex items-center gap-2 mb-4">
              <Search className="w-5 h-5 text-accent" />
              <h2 className="text-2xl font-bold">Recall & Search</h2>
            </div>

            <Card className="p-6 bg-card border-accent/30 shadow-glow-purple h-[400px] flex flex-col">
              <div className="flex-1 overflow-y-auto mb-4 space-y-3">
                <div className="text-center py-12">
                  <Brain className="w-12 h-12 text-accent mx-auto mb-3 opacity-50" />
                  <p className="text-sm text-muted-foreground">
                    Ask me anything about your notes...
                    <br />
                    <span className="text-xs">
                      "What did I write about productivity last week?"
                    </span>
                  </p>
                </div>
              </div>

              <div className="flex gap-2">
                <Input
                  placeholder="Ask your SecondBrain..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-input border-border focus:border-accent focus:shadow-glow-purple"
                />
                <Button
                  variant="outline"
                  className="border-accent/50 hover:border-accent hover:shadow-glow-purple"
                >
                  <Search className="w-4 h-4" />
                </Button>
              </div>
            </Card>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3">
              <Card className="p-4 bg-card/50 border-border/30 text-center">
                <div className="text-2xl font-bold text-primary">0</div>
                <div className="text-xs text-muted-foreground">Notes</div>
              </Card>
              <Card className="p-4 bg-card/50 border-border/30 text-center">
                <div className="text-2xl font-bold text-accent">0</div>
                <div className="text-xs text-muted-foreground">Queries</div>
              </Card>
              <Card className="p-4 bg-card/50 border-border/30 text-center">
                <div className="text-2xl font-bold text-secondary">0</div>
                <div className="text-xs text-muted-foreground">Tags</div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
