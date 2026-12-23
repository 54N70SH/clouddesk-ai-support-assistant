# \# CloudDesk AI Support Assistant

# 

# An AI-powered SaaS customer support demonstration built using React, TypeScript, Vite and TensorPass AI Connect.

# 

# CloudDesk demonstrates how a SaaS business can offer AI-assisted customer support while allowing visitors to connect their own supported AI provider accounts.

# 

# \## Business Use Case

# 

# SaaS companies often incur recurring AI inference costs when providing AI-powered customer support.

# 

# This project demonstrates an alternative integration model in which customers connect their own AI provider through TensorPass AI Connect, while CloudDesk manages its product knowledge and support experience.

### Application Screenshot

![CloudDesk AI Support Assistant](docs/screenshots/clouddesk-dashboard.png) 

# Provider usage remains subject to the customer's AI provider's pricing, limits and terms.

# 

# \## Features

# 

# \- Customer support dashboard and chat interface.

# \- TensorPass AI Connect React integration.

# \- Customer-connected AI provider workflow.

# \- Knowledge-base search using a read-only tool.

# \- Keyword-based relevance scoring.

# \- Support articles covering accounts, passwords, subscriptions, invoices and troubleshooting.

# \- Human-support guidance.

# \- Basic safeguards against sharing sensitive customer information.

# 

# \## Technology Stack

# 

# \- React 19

# \- TypeScript

# \- Vite 8

# \- TensorPass AI Connect SDK

# \- TensorPass AI Connect React

# \- CSS

# 

# \## Architecture

#See the detailed documentation:

- [System Architecture](docs/architecture.md)
- [Architecture Diagram (Mermaid)](docs/architecture.mmd)

### Architecture Overview

The following diagram illustrates the customer journey,
TensorPass AI Connect integration, AI provider connection,
and CloudDesk knowledge-base workflow.

```mermaid
flowchart TD
    A["CloudDesk Customer"] --> B["CloudDesk Support Website"]
    B --> C["Connect AI Provider"]
    C --> D["TensorPass AI Connect"]
    D --> E["Customer AI Provider"]
    E --> F["AI Support Assistant"]
    F --> G["Knowledge Base Search"]
    G --> H["CloudDesk Knowledge Base"]
    H --> G
    G --> F
    F --> I["Answer to Customer"] 

# 1\. Customer opens the CloudDesk support portal.

# 2\. Customer connects a supported AI provider through TensorPass AI Connect.

# 3\. Customer asks a support question.

# 4\. The AI assistant can invoke the `search\_help\_articles` tool.

# 5\. The tool searches the CloudDesk knowledge base.

# 6\. Relevant articles are returned to the assistant.

# 7\. The assistant generates a customer-facing response.

# 

# \## Knowledge Base

# 

# The initial demonstration includes six sample articles:

# 

# | ID | Topic |

# |---|---|

# | KB001 | Password reset |

# | KB002 | Account details |

# | KB003 | Subscription plans |

# | KB004 | Invoice history |

# | KB005 | Login troubleshooting |

# | KB006 | Human support |

# 

# \## Getting Started

# 

# Requirements: Node.js 20.19+ or 22.12+ and npm.

# 

# Clone the repository:

# 

# ```bash

# git clone https://github.com/54N70SH/clouddesk-ai-support-assistant.git

# cd clouddesk-ai-support-assistant

# ```

# 

# Install dependencies:

# 

# ```bash

# npm install

# ```

# 

# Configure the environment:

# 

# ```bash

# cp .env.example .env

# ```

# 

# Add your TensorPass site key to `.env`:

# 

# ```env

# VITE\_TENSORPASS\_SITE\_KEY=your\_site\_key

# ```

# 

# Start the development server:

# 

# ```bash

# npm run dev

# ```

# 

# Build for production:

# 

# ```bash

# npm run build

# ```

# 

# Run lint checks:

# 

# ```bash

# npm run lint

# ```

# 

# \## Current Scope and Limitations

# 

# This is a portfolio demonstration, not a production-ready customer support platform.

# 

# \- Knowledge retrieval currently uses keyword-based matching, not vector embeddings.

# \- Knowledge-base content is sample data.

# \- Human support escalation provides guidance but does not create a live support ticket.

# \- No customer authentication or persistent conversation storage is implemented.

# \- AI provider availability, usage and billing depend on the connected provider and TensorPass configuration.

# 

# \## Future Enhancements

# 

# \- Automated unit and integration tests.

# \- Improved semantic knowledge retrieval.

# \- Live ticketing integration.

# \- Analytics and support performance dashboards.

# \- Role-based access and audit logging.

# \- Production deployment and monitoring.

# 

# \## Author

# 

# Santosh Venkatesh Yadav

# 

# GitHub: https://github.com/54N70SH

# 

# \---

# 

# Built as a practical demonstration of AI-enabled SaaS product integration using TensorPass AI Connect.

