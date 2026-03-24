import { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, User, ArrowRight } from 'lucide-react';
import { WHATSAPP_LINK, PHONE_PRIMARY, EMAIL, ADDRESS } from '../constants';

const knowledgeBase = [
  {
    keywords: ['service', 'services', 'offer', 'do you do', 'what do you', 'provide'],
    answer: 'We offer a wide range of construction and fabrication services including:\n\n• Residential Construction\n• Commercial Construction\n• Aluminium Windows\n• Aluminium Doors\n• Garage Doors\n• Pergolas\n• Shower Cubicles\n• Glass & Aluminium Fabrication\n\nWould you like a quote for any of these services?',
  },
  {
    keywords: ['price', 'cost', 'quote', 'quotation', 'how much', 'pricing', 'charge', 'rate', 'expensive', 'affordable', 'budget'],
    answer: 'Our pricing depends on the specific project requirements, materials, and scope of work. We offer FREE quotations!\n\nFor an accurate quote, please share your project details with us on WhatsApp — our team will respond promptly with a detailed estimate.',
    escalate: true,
  },
  {
    keywords: ['window', 'windows', 'aluminium window'],
    answer: 'We specialize in high-quality aluminium windows including:\n\n• Sliding windows\n• Casement (top-hung) windows\n• Fixed windows\n• Bay/corner windows\n\nAll our windows are custom-made to your exact specifications. Would you like a free quotation?',
  },
  {
    keywords: ['door', 'doors', 'aluminium door', 'sliding door'],
    answer: 'We supply and install various aluminium door systems:\n\n• Sliding doors\n• Hinged doors\n• Folding/stacking doors\n• Shopfront doors\n\nOur doors are built for durability, security, and style. Contact us for a free quote!',
  },
  {
    keywords: ['garage', 'garage door'],
    answer: 'We offer professional garage door solutions including:\n\n• Roll-up garage doors\n• Sectional garage doors\n• Tip-up garage doors\n\nAll installed with quality fittings for security and durability.',
  },
  {
    keywords: ['pergola', 'pergolas', 'shade', 'outdoor'],
    answer: 'Our aluminium pergolas are perfect for:\n\n• Patios and verandas\n• Garden shade structures\n• Commercial outdoor spaces\n• Carports\n\nThey are durable, low-maintenance, and stylishly designed.',
  },
  {
    keywords: ['shower', 'cubicle', 'bathroom', 'glass shower'],
    answer: 'We design and install elegant shower cubicles including:\n\n• Frameless glass enclosures\n• Semi-frameless designs\n• Sliding shower doors\n• Custom shapes and sizes\n\nAll with waterproof finishing and precision fitting.',
  },
  {
    keywords: ['build', 'house', 'home', 'residential', 'construction'],
    answer: 'We build quality residential homes from foundation to finishing. Our services include:\n\n• New home construction\n• Home extensions\n• Renovations\n• Foundation to roof solutions\n\nWe handle projects of all sizes with professional quality.',
  },
  {
    keywords: ['commercial', 'office', 'shop', 'mall', 'business', 'building'],
    answer: 'Our commercial construction services include:\n\n• Office buildings\n• Retail/shop spaces\n• Shopping centres\n• Warehouses\n• Shopfront installations\n\nWe have completed major commercial projects including The Village Mall.',
  },
  {
    keywords: ['location', 'where', 'address', 'find you', 'based', 'office', 'visit'],
    answer: `We are located at:\n\n📍 ${ADDRESS}\n\nFeel free to visit us or contact us to arrange a site visit for your project.`,
  },
  {
    keywords: ['contact', 'phone', 'call', 'reach', 'number', 'email', 'whatsapp'],
    answer: `You can reach us through:\n\n📞 Phone: ${PHONE_PRIMARY}\n📧 Email: ${EMAIL}\n📍 Address: ${ADDRESS}\n\nOr chat with us directly on WhatsApp for the fastest response!`,
    escalate: true,
  },
  {
    keywords: ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'good evening', 'howzit'],
    answer: 'Hello! 👋 Welcome to Matopo Africa Construction. How can I help you today?\n\nYou can ask me about:\n• Our services\n• Pricing & quotations\n• Our location\n• Specific products (windows, doors, etc.)\n\nOr I can connect you with our team on WhatsApp.',
  },
  {
    keywords: ['thank', 'thanks', 'cheers', 'appreciate'],
    answer: "You're welcome! If you need anything else, feel free to ask. We're here to help with all your construction and aluminium needs. 😊",
  },
  {
    keywords: ['glass', 'fabrication', 'custom', 'bespoke'],
    answer: 'Our glass and aluminium fabrication services include:\n\n• Custom glass cutting and fitting\n• Shopfront glazing\n• Glass balustrades\n• Partitions and screens\n• Bespoke architectural glass\n\nWe can fabricate to any specification. Contact us with your requirements!',
  },
  {
    keywords: ['a-frame', 'aframe', 'triangle', 'unique', 'special'],
    answer: "We've completed stunning A-frame structures featuring full glass facades with aluminium and steel framing. These are perfect for lodges, holiday homes, and unique architectural designs. Check out our Projects page to see our A-frame work!",
  },
  {
    keywords: ['time', 'how long', 'duration', 'timeline', 'when', 'deadline'],
    answer: 'Project timelines vary depending on the scope and complexity:\n\n• Window/door installations: 1-3 days\n• Shower cubicles: 1-2 days\n• Pergolas: 2-5 days\n• Residential construction: 3-12 months\n• Commercial projects: varies\n\nFor an accurate timeline, please share your project details with us.',
    escalate: true,
  },
];

function findAnswer(message) {
  const lower = message.toLowerCase();
  let bestMatch = null;
  let bestScore = 0;

  for (const entry of knowledgeBase) {
    let score = 0;
    for (const keyword of entry.keywords) {
      if (lower.includes(keyword)) {
        score += keyword.length;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestMatch = entry;
    }
  }

  if (bestMatch && bestScore > 0) {
    return bestMatch;
  }

  return {
    answer: "I appreciate your question! For more detailed or specific enquiries, our team can assist you directly on WhatsApp — they'll respond quickly with the information you need.",
    escalate: true,
  };
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'bot',
      text: "Hello! 👋 I'm the Matopo Africa Construction assistant. How can I help you today?\n\nAsk me about our services, pricing, location, or anything else!",
    },
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = input.trim();
    setInput('');

    setMessages((prev) => [...prev, { role: 'user', text: userMessage }]);

    setTimeout(() => {
      const result = findAnswer(userMessage);
      setMessages((prev) => [
        ...prev,
        { role: 'bot', text: result.answer, escalate: result.escalate },
      ]);
    }, 600);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* Chat Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-24 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-110 ${
          isOpen ? 'bg-[#111111] text-white rotate-0' : 'bg-[#22A652] text-white'
        }`}
        aria-label="Chat with us"
      >
        {isOpen ? <X size={22} /> : <MessageSquare size={22} />}
      </button>

      {/* Chat Window */}
      <div
        className={`fixed bottom-[7.5rem] right-6 z-50 w-[370px] max-w-[calc(100vw-2rem)] transition-all duration-300 origin-bottom-right ${
          isOpen ? 'scale-100 opacity-100 pointer-events-auto' : 'scale-90 opacity-0 pointer-events-none'
        }`}
      >
        <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden flex flex-col" style={{ height: '520px' }}>
          {/* Header */}
          <div className="bg-[#22A652] p-4 flex items-center gap-3 shrink-0">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
              <Bot size={20} className="text-white" />
            </div>
            <div>
              <h3 className="text-white font-semibold text-sm">Matopo Assistant</h3>
              <p className="text-white/80 text-xs">Ask us anything about our services</p>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#F5F5F5]">
            {messages.map((msg, index) => (
              <div key={index} className={`flex gap-2.5 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                  msg.role === 'user' ? 'bg-[#111111]' : 'bg-[#22A652]'
                }`}>
                  {msg.role === 'user' ? <User size={14} className="text-white" /> : <Bot size={14} className="text-white" />}
                </div>
                <div className={`max-w-[75%] ${msg.role === 'user' ? 'text-right' : ''}`}>
                  <div className={`rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                    msg.role === 'user'
                      ? 'bg-[#111111] text-white rounded-br-md'
                      : 'bg-white text-gray-700 rounded-bl-md shadow-sm border border-gray-100'
                  }`}>
                    {msg.text}
                  </div>
                  {msg.escalate && msg.role === 'bot' && (
                    <a
                      href={WHATSAPP_LINK}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 mt-2 bg-[#25D366] text-white text-xs font-semibold px-4 py-2 rounded-full hover:bg-[#1fb855] transition-colors shadow-sm"
                    >
                      Continue on WhatsApp
                      <ArrowRight size={12} />
                    </a>
                  )}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-3 bg-white border-t border-gray-100 shrink-0">
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type your question..."
                className="flex-1 px-4 py-2.5 bg-[#F5F5F5] rounded-xl text-sm text-[#111111] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#22A652]/20 border border-gray-200 focus:border-[#22A652]"
              />
              <button
                onClick={handleSend}
                disabled={!input.trim()}
                className="w-10 h-10 bg-[#22A652] rounded-xl flex items-center justify-center text-white hover:bg-[#1b8a43] transition-colors disabled:opacity-40 disabled:cursor-not-allowed shrink-0"
              >
                <Send size={16} />
              </button>
            </div>
            <p className="text-[10px] text-gray-400 text-center mt-2">
              For complex queries, our team is available on{' '}
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="text-[#22A652] font-medium hover:underline">
                WhatsApp
              </a>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
