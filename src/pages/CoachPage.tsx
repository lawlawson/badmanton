import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Send } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const COACH_SYSTEM = `You are Coach Bev, a concise, tactical badminton coaching AI. You focus on biomechanics, footwork patterns, and match strategy. Keep responses under 150 words. Use bullet points for actionable cues. Be clinical and encouraging.`;

const suggestions = [
  'How do I improve my backhand clear?',
  'Best footwork drills for singles?',
  'Tips for smash defense',
];

function TypingIndicator() {
  return (
    <div className='flex gap-1 px-4 py-3'>
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className='h-2 w-2 rounded-full bg-primary/40 animate-pulse-dot'
          style={{ animationDelay: `${i * 0.2}s` }}
        />
      ))}
    </div>
  );
}

export default function CoachPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content:
        "I'm **Coach Bev**. Ask me anything about badminton technique, footwork, or match strategy. I'll give you precise, actionable cues.",
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: 'smooth',
    });
  }, [messages, loading]);

  const sendMessage = async (text: string) => {
    if (!text.trim() || loading) return;
    const userMsg: Message = { role: 'user', content: text.trim() };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput('');
    setLoading(true);

    // Simulate AI response (replace with real API when Lovable Cloud is enabled)
    setTimeout(() => {
      const responses: Record<string, string> = {
        default: `Great question! Here are my key cues:\n\n- **Preparation**: Start with a full shoulder rotation\n- **Contact point**: Hit at the highest reachable point\n- **Follow through**: Let the racket naturally decelerate\n- **Recovery**: Immediately return to base position\n\nPractice this in sets of 20 repetitions.`,
        backhand: `For a better **backhand clear**:\n\n- **Grip**: Switch to a thumb-up backhand grip early\n- **Body rotation**: Turn your back to the net, lead with the elbow\n- **Contact**: Pronate the forearm at the highest point\n- **Power source**: Hip rotation → shoulder → elbow → wrist\n\nDrill: Shadow 50 backhand swings daily focusing on the kinetic chain.`,
        footwork: `Key **footwork drills** for singles:\n\n- **Shadow footwork**: 3 sets of 60s, covering all 6 corners\n- **Split step timing**: Practice landing as opponent contacts shuttle\n- **Chasse steps**: Move laterally without crossing feet\n- **Lunge recovery**: Push off from the front foot, not pull\n\nConsistency over speed — clean patterns first, then add pace.`,
        defense: `**Smash defense** fundamentals:\n\n- **Stance**: Wide base, racket at chest height, weight forward\n- **Position**: Stand 1m behind mid-court\n- **Block return**: Short compact swing, racket face slightly open\n- **Drive return**: Flat, fast reply aimed at the body\n- **Lift**: High and deep to rear corners when under pressure\n\nKey: Read the smasher's body angle to predict direction.`,
      };

      let response = responses.default;
      const lower = text.toLowerCase();
      if (lower.includes('backhand') || lower.includes('clear'))
        response = responses.backhand;
      else if (lower.includes('footwork') || lower.includes('drill'))
        response = responses.footwork;
      else if (
        lower.includes('defense') ||
        lower.includes('smash') ||
        lower.includes('defend')
      )
        response = responses.defense;

      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: response },
      ]);
      setLoading(false);
    }, 1200);
  };

  return (
    <div className='flex flex-col h-screen max-w-lg mx-auto'>
      {/* Header */}
      <div className='px-5 pt-14 pb-3'>
        <p className='text-section mb-1'>AI Coaching</p>
        <h1 className='text-display text-foreground'>Coach Bev</h1>
      </div>

      {/* Messages */}
      <div
        ref={scrollRef}
        className='flex-1 overflow-y-auto px-5 pb-4 hide-scrollbar'>
        {messages.map((msg, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: [0.2, 0, 0, 1] }}
            className={`mb-3 ${msg.role === 'user' ? 'flex justify-end' : 'flex justify-start'}`}>
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                msg.role === 'user'
                  ? 'bg-primary text-primary-foreground rounded-br-md'
                  : 'bg-card text-foreground shadow-layered rounded-bl-md'
              }`}>
              {msg.role === 'assistant' ? (
                <div className='prose prose-sm prose-green max-w-none [&_p]:mb-2 [&_ul]:mb-2 [&_li]:mb-0.5 [&_strong]:text-foreground'>
                  <ReactMarkdown>{msg.content}</ReactMarkdown>
                </div>
              ) : (
                msg.content
              )}
            </div>
          </motion.div>
        ))}
        {loading && (
          <div className='flex justify-start mb-3'>
            <div className='bg-card rounded-2xl shadow-layered rounded-bl-md'>
              <TypingIndicator />
            </div>
          </div>
        )}

        {/* Suggestions - only show at start */}
        {messages.length === 1 && (
          <div className='mt-2 flex flex-wrap gap-2'>
            {suggestions.map((s) => (
              <button
                key={s}
                onClick={() => sendMessage(s)}
                className='bg-card text-xs text-muted-foreground px-3 py-2 rounded-xl shadow-soft press-effect'>
                {s}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Input */}
      <div className='px-5 pb-20 pt-2 bg-background'>
        <div className='flex items-center gap-2 bg-card rounded-2xl shadow-layered p-1.5'>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && sendMessage(input)}
            placeholder='Ask Coach Bev...'
            className='flex-1 bg-transparent px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground outline-none'
          />
          <button
            onClick={() => sendMessage(input)}
            disabled={!input.trim() || loading}
            className='h-10 w-10 rounded-xl bg-primary text-primary-foreground flex items-center justify-center press-effect disabled:opacity-40'>
            <Send className='h-4 w-4' />
          </button>
        </div>
      </div>
    </div>
  );
}
