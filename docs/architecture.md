
# CloudDesk AI Support Assistant – Architecture

## Overview

CloudDesk AI Support Assistant demonstrates how a SaaS
business can integrate TensorPass AI Connect to allow
customers to use their own AI provider accounts.

## Components

1. CloudDesk Frontend
   - React and TypeScript
   - Customer support chat interface
   - AI provider connection status

2. TensorPass AI Connect
   - Customer AI connection
   - Provider and model selection
   - AI chat integration

3. Support Assistant
   - System instructions
   - Knowledge-base search tool
   - Response presentation

4. Knowledge Base
   - Password reset
   - Account management
   - Subscription plans
   - Invoice history
   - Login troubleshooting
   - Human support escalation guidance

## Request Flow

1. Customer opens CloudDesk Support.
2. Customer connects an AI provider.
3. Customer submits a support question.
4. AI assistant searches the CloudDesk knowledge base.
5. Relevant articles are returned.
6. AI generates an answer using the retrieved information.
7. Customer receives the response.

## Security and Limitations

- The knowledge-base search tool is read-only.
- The assistant must not request passwords or payment details.
- No real customer records are used.
- Knowledge retrieval currently uses keyword matching,
  not vector embeddings or semantic RAG.
- AI provider usage remains subject to provider pricing,
  quotas and terms.

## Business Value

- Customer-controlled AI provider connection.
- Reduced direct inference expenditure potential.
- SaaS-owned knowledge and support workflows.
- Extensible foundation for future support automation.
