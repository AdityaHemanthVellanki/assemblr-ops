export class AssemblrError extends Error {
  constructor(
    message: string,
    public readonly code: string,
    public readonly statusCode: number = 500,
    public readonly details?: Record<string, unknown>,
  ) {
    super(message);
    this.name = 'AssemblrError';
  }
}

export class ValidationError extends AssemblrError {
  constructor(message: string, details?: Record<string, unknown>) {
    super(message, 'VALIDATION_ERROR', 400, details);
    this.name = 'ValidationError';
  }
}

export class AuthenticationError extends AssemblrError {
  constructor(message: string = 'Invalid or missing authentication') {
    super(message, 'AUTHENTICATION_ERROR', 401);
    this.name = 'AuthenticationError';
  }
}

export class AuthorizationError extends AssemblrError {
  constructor(message: string = 'Insufficient permissions') {
    super(message, 'AUTHORIZATION_ERROR', 403);
    this.name = 'AuthorizationError';
  }
}

export class NotFoundError extends AssemblrError {
  constructor(resource: string, id: string) {
    super(`${resource} not found: ${id}`, 'NOT_FOUND', 404);
    this.name = 'NotFoundError';
  }
}

export class PolicyBlockedError extends AssemblrError {
  constructor(policyName: string, details?: Record<string, unknown>) {
    super(
      `Execution blocked by policy: ${policyName}`,
      'POLICY_BLOCKED',
      403,
      details,
    );
    this.name = 'PolicyBlockedError';
  }
}
