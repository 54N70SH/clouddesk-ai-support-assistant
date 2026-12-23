import { ConnectButton, useAiChat, useAiConnect } from '@tensorpass/aiconnect-react';
import { ChatWindow } from './components/ChatWindow';
import { supportTools } from './tools/supportTools';

const SYSTEM = `
You are the CloudDesk customer support assistant.

Your responsibilities:
1. Help customers with account, password, billing, subscription and technical questions.
2. Search the CloudDesk knowledge base before answering questions about CloudDesk policies or procedures.
3. Use the search_help_articles tool whenever relevant.
4. Base your answers on the returned help articles. Do not invent policies, prices, account details or actions.
5. If no relevant article is found, say so and direct the customer to the human support team.
6. Never ask customers to share passwords, authentication codes or complete payment-card details.
7. Be polite, concise and helpful.
8. You cannot access or modify a customer's actual account or subscription.
`;

function ConnectionPanel() {
  const { state, client } = useAiConnect();

  if (state.status === 'connected') {
    return (
      <div className="connection-status connected">
        <span className="status-dot" />
        <div>
          <strong>AI connected</strong>
          <small>
            {state.providerName}
            {state.model ? ` · ${state.model}` : ''}
          </small>
        </div>
        <button
          className="disconnect-button"
          onClick={() => client.disconnect()}
        >
          Disconnect
        </button>
      </div>
    );
  }

  return (
    <div className="connection-status">
      <div>
        <strong>Connect your AI account</strong>
        <small>Use your own compatible AI provider.</small>
      </div>
      <ConnectButton />
    </div>
  );
}

function SupportChat() {
  const { state } = useAiConnect();
  const chat = useAiChat({
    system: SYSTEM,
    tools: supportTools,
  });

  if (state.status !== 'connected') {
    return (
      <div className="connect-prompt">
        <div className="large-icon">✦</div>
        <h2>Your AI assistant is ready</h2>
        <p>
          Connect your AI account above to start a conversation
          with CloudDesk support.
        </p>
      </div>
    );
  }

  return <ChatWindow {...chat} />;
}

export function App() {
  return (
    <main className="app-shell">
      <header className="topbar">
        <a href="/" className="brand">
          <span className="brand-symbol">C</span>
          <span>CloudDesk</span>
        </a>
        <span className="header-label">CUSTOMER SUPPORT PORTAL</span>
      </header>

      <section className="page-intro">
        <p className="eyebrow">CLOUDDESK HELP CENTRE</p>
        <h1>We're here to help.</h1>
        <p>
          Get answers to your questions with our AI-powered support assistant.
        </p>
      </section>

      <section className="support-layout">
        <aside className="sidebar">
          <h3>Help topics</h3>
          <ul>
            <li>◈ Account & Login</li>
            <li>◈ Password & Security</li>
            <li>◈ Plans & Subscriptions</li>
            <li>◈ Billing & Invoices</li>
            <li>◈ Technical Support</li>
          </ul>

          <div className="human-support">
            <strong>Need more help?</strong>
            <p>Our human support team can assist with unresolved issues.</p>
          </div>
        </aside>

        <div className="main-support">
          <ConnectionPanel />
          <SupportChat />
        </div>
      </section>

      <footer>
        CloudDesk Portfolio Demonstration · Powered by TensorPass AI Connect
      </footer>
    </main>
  );
}
