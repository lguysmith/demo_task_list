import '@testing-library/jest-dom';
import { server } from '../src/mocks/server';

// Start server before all tests
beforeAll(() => server.listen());

// Reset handlers between tests (so tests don’t leak state)
afterEach(() => server.resetHandlers());

// Clean up after all tests
afterAll(() => server.close());
