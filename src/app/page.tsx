import { AnimatedGridBackground } from "@/components/animated-grid-background";
import { ChatInterface } from "@/components/chat-interface";
import { Header } from "@/components/header";

export default function Home() {
  return (
    <>
      <AnimatedGridBackground />
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-1 flex flex-col">
          <ChatInterface />
        </main>
      </div>
    </>
  );
}
