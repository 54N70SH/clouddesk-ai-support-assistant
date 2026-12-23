import { useState } from 'react';
import type { FormEvent } from 'react';
import type { ChatTurn } from '@tensorpass/aiconnect-react';

interface ChatWindowProps {
  turns: ChatTurn[];
  busy: boolean;
  error: string | null;
  send: (question: string) => void;
  stop: () => void;
}

export function ChatWindow({
  turns,
  busy,
  error,
  send,
  stop,
}: ChatWindowProps) {
  const [question, setQuestion] = useState('');

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = question.trim();

    if (!trimmed || busy) return;

    send(trimmed);
    setQuestion('');
  };

  return (
    <section className="chat-panel">
      <div className="chat-heading">
        <div>
          <h2>CloudDesk AI Assistant</h2>
          <p>Ask a question about your CloudDesk account.</p>
        </div>
        <span className="online-indicator">AI SUPPORT</span>
      </div>

      <div className="conversation">
        {turns.length === 0 && (
          <div className="welcome-message">
            <div className="assistant-avatar">C</div>
            <h3>How can we help you today?</h3>
            <p>
              Ask about passwords, account settings, subscriptions,
              invoices or technical issues.
            </p>
            <div className="suggestions">
              {[
                'How do I reset my password?',
                'Where can I find my invoice?',
                'How do I change my subscription?',
              ].map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => send(suggestion)}
                  disabled={busy}
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        )}

        {turns.map((turn, index) => (
          <article className="conversation-turn" key={index}>
            <div className="customer-question">
              <span className="avatar customer-avatar">Y</span>
              <p>{turn.question}</p>
            </div>

            {turn.tools.map(({ call, result }) => (
              <div className="tool-activity" key={call.id}>
                <span>⚙</span>
                <div>
                  <strong>{call.name}</strong>
                  <p>
                    {result
                      ? 'Knowledge-base search completed'
                      : 'Searching support articles...'}
                  </p>
                </div>
              </div>
            ))}

            {turn.answer && (
              <div className="assistant-answer">
                <span className="avatar assistant-avatar">C</span>
                <p>{turn.answer}</p>
              </div>
            )}
          </article>
        ))}

        {busy && <p className="typing-indicator">Assistant is responding...</p>}
        {error && <p className="error-message">{error}</p>}
      </div>

      <form className="chat-form" onSubmit={submit}>
        <input
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          placeholder="Type your support question..."
          aria-label="Support question"
          disabled={busy}
        />
        {busy ? (
          <button type="button" className="stop-button" onClick={stop}>
            Stop
          </button>
        ) : (
          <button type="submit" disabled={!question.trim()}>
            Send
          </button>
        )}
      </form>

      <p className="chat-disclaimer">
        AI-generated support guidance. Do not share passwords or payment-card details.
      </p>
    </section>
  );
}
