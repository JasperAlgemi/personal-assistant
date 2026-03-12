---
name: nestjs-unit-testing
description: This skill is required for any NestJS unit test you write. It describes what should be unit tested, how tests should be structured, and which libraries to use. ALWAYS use this skill and follow its content when writing NestJS unit tests.
---

# NestJS Unit Testing Requirements

## Core Principles

### 1. ALWAYS Use Jest and NestJS Testing Utilities

-   Use `@nestjs/testing` for ALL test setup
-   Use `Test.createTestingModule()` to create the testing module
-   Use `.compile()` to compile the module and get the testing module instance
-   Access instances using `module.get<ServiceType>(ServiceToken)`
-   Use `mock<TYPE>()` from jest-mock-extended for creating mocks
-   Use `when()` from jest-when for stubbing method return values

### 2. Test Meaningful Behaviors, Not Implementation Details

-   Test ONLY the public API of the class (public methods and their return values)
-   Verify actual outputs and side effects, not just that methods were called
-   DO NOT test private methods directly
-   NEVER create separate tests just to verify internal state changes
-   Avoid overly granular tests that test the same behavior multiple times
-   Group related behaviors into single meaningful tests
-   Example: Test "returns user data when user exists" (verifies return value) instead of "calls repository.findOne"

### 3. Test via Public Methods

-   Call public methods with various inputs, then verify outputs or side effects
-   DO NOT access private properties or methods
-   For testing that events are emitted: Verify the actual emission or observable behavior
-   Focus on what the class does, not how it does it

### 4. One Expect Per Test

-   Each test must contain EXACTLY one `expect()` statement
-   Split tests with multiple assertions into separate test cases
-   Each test should verify one specific behavior

### 5. Always Run Linting and Tests

-   Run linting AFTER creating tests to verify code style compliance
-   Execute tests and fix ALL failing tests before completion
-   Verify test count matches expectations

## Test Structure

### Variable Declaration and Setup

**CRITICAL: ALL variables MUST be declared at the top of the describe block, regardless of where they are initialized.**

Pattern:

1. Declare ALL variables at the top (both always-initialized and conditional)
2. Initialize always-needed instances in the main `beforeEach`
3. Initialize conditional instances in nested describe block's `beforeEach` where needed
4. NEVER declare variables inside nested describe blocks

```typescript
describe('ServiceName', () => {
    let service: ServiceName;
    let mockRepository: MockType<Repository<Entity>>;
    let conditionalDependency: DependencyService; // Declared here even though initialized later

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            providers: [
                ServiceName,
                {
                    provide: getRepositoryToken(Entity),
                    useFactory: mockRepositoryFactory,
                },
            ],
        }).compile();

        service = module.get<ServiceName>(ServiceName);
        mockRepository = module.get(getRepositoryToken(Entity));
    });

    describe('when dependency is available', () => {
        beforeEach(async () => {
            const module: TestingModule = await Test.createTestingModule({
                providers: [ServiceName, DependencyService],
            }).compile();

            conditionalDependency = module.get<DependencyService>(DependencyService);
        });

        it('should use dependency to process data', async () => {
            const result = await service.processWithDependency();
            expect(result).toBe(expectedValue);
        });
    });
});
```

### Grouping Tests

Use nested `describe` blocks to group tests by feature and condition:

```typescript
describe('ServiceName', () => {
    describe('when user is authenticated', () => {
        describe('getData', () => {
            it('should return user data', async () => {
                const result = await service.getData(userId);
                expect(result).toEqual(expectedData);
            });
        });
    });
});
```

## Solitary Unit Tests - CRITICAL

-   NEVER import real dependencies - they must be mocked
-   Mock ALL services, repositories, and external dependencies used by the class
-   Use `mock<TYPE>()` from jest-mock-extended to create mocks
-   Only test the class in isolation

Example for service with repository:

```typescript
const mockRepositoryFactory = mock<Repository>();

const module: TestingModule = await Test.createTestingModule({
    providers: [
        UserService,
        {
            provide: getRepositoryToken(User),
            useValue: mockRepositoryFactory,
        },
    ],
}).compile();
```

## Mocking and Spying

### Why Use `when()` from jest-when

The `when()` syntax provides several benefits over direct mock methods:

-   **Type-safe parameter matching**: Catches mismatched arguments at the call site
-   **Clear intent**: Makes it obvious what inputs produce what outputs
-   **Better error messages**: Helpful failures when methods are called with unexpected arguments
-   **Explicit stubbing**: Each test clearly shows what inputs it expects

Example comparing approaches:

```typescript
// AVOID: Generic stubbing
mockRepository.findOne.mockResolvedValue(mockUser); // Returns mockUser for ANY input

// PREFER: Explicit parameter matching with when()
when(mockRepository.findOne)
    .calledWith({ where: { id: 1 } })
    .mockResolvedValue(mockUser);
```

### Service/Repository Mocking

**ONLY mock dependencies if the class actually uses them:**

-   Use `useFactory` or `useValue` to provide mocks in the testing module
-   Access mocked dependencies with `module.get<Type>(Token)`
-   Use `mock<TYPE>()` from jest-mock-extended for mocks
-   Use `when()` from jest-when for stubbing method return values
-   DO NOT add mocks if the class doesn't use any dependencies

```typescript
// Service uses UserRepository
const mockRepository = mock<Repository>();

const module: TestingModule = await Test.createTestingModule({
    providers: [
        UserService,
        {
            provide: getRepositoryToken(User),
            useValue: mockRepository,
        },
    ],
}).compile();

// In test
when(mockRepository.findOne)
    .calledWith({ where: { id: 1 } })
    .mockResolvedValue(mockUser);
const result = await service.getUser(1);
expect(result).toEqual(mockUser);
```

### Method Spying

Use `jest.spyOn()` when you need to verify that a method was called or to mock its behavior:

```typescript
it('should call logger when error occurs', async () => {
    const loggerSpy = jest.spyOn(service['logger'], 'error');
    await service.methodThatLogs();
    expect(loggerSpy).toHaveBeenCalledWith(expectedMessage);
});
```

## Testing Async Methods

-   All async tests must use `async/await`
-   Stub async methods with `when()` from jest-when

```typescript
it('should return user data', async () => {
    when(mockRepository.findOne)
        .calledWith({ where: { id: 1 } })
        .mockResolvedValue(mockUser);
    const result = await service.getUser(1);
    expect(result).toEqual(mockUser);
});

it('should throw error when user not found', async () => {
    when(mockRepository.findOne)
        .calledWith({ where: { id: 1 } })
        .mockResolvedValue(null);
    await expect(service.getUser(1)).rejects.toThrow(NotFoundException);
});
```

## Testing Controllers

Controllers should be tested similarly to services, mocking all service dependencies:

```typescript
describe('UserController', () => {
    let controller: UserController;
    let mockUserService: MockProxy<UserService>;

    beforeEach(async () => {
        mockUserService = mock<UserService>();

        const module: TestingModule = await Test.createTestingModule({
            controllers: [UserController],
            providers: [
                {
                    provide: UserService,
                    useValue: mockUserService,
                },
            ],
        }).compile();

        controller = module.get<UserController>(UserController);
    });

    it('should return user data', async () => {
        when(mockUserService.getUser).calledWith('1').mockResolvedValue(mockUser);
        const result = await controller.getUser('1');
        expect(result).toEqual(mockUser);
    });
});
```

## Testing Gateways (WebSocket)

Gateways should be tested by mocking the socket and any service dependencies:

```typescript
describe('ChatGateway', () => {
    let gateway: ChatGateway;
    let mockChatService: MockProxy<ChatService>;
    let mockSocket: MockProxy<Socket>;

    beforeEach(async () => {
        mockChatService = mock<ChatService>();

        const module: TestingModule = await Test.createTestingModule({
            providers: [
                ChatGateway,
                {
                    provide: ChatService,
                    useValue: mockChatService,
                },
            ],
        }).compile();

        gateway = module.get<ChatGateway>(ChatGateway);
        mockSocket = mock<Socket>();
        mockSocket.id = 'test-socket-id';
    });

    it('should emit message to socket', async () => {
        const message = 'Hello';
        await gateway.handleMessage(mockSocket, message);
        expect(mockSocket.emit).toHaveBeenCalledWith('message', expectedPayload);
    });
});
```

## Testing Checklist

Before completing:

1. ✓ Using @nestjs/testing with Test.createTestingModule()
2. ✓ Using mock<TYPE>() from jest-mock-extended for all mocks
3. ✓ Using when() from jest-when for all method stubbing
4. ✓ ALL variables declared at top of describe block; NEVER declare variables inside nested describe blocks
5. ✓ Always-needed instances initialized in main beforeEach, conditional instances in nested beforeEach only
6. ✓ Testing actual outputs and behaviors, not just that methods were called
7. ✓ Testing meaningful behaviors, not implementation details (NEVER test private methods)
8. ✓ Testing via public API (public methods and their return values)
9. ✓ Dependencies mocked ONLY if class uses them
10. ✓ One expect per test
11. ✓ No tests of private properties or methods
12. ✓ NO real dependencies imported (use mocks for all dependencies)
13. ✓ Async methods tested with async/await
14. ✓ Linting executed and passing
15. ✓ Tests executed and ALL passing

## Example Test File

```typescript
import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { UserService } from './user.service';
import { User } from './entities/user.entity';
import { NotFoundException } from '@nestjs/common';
import { mock, MockProxy } from 'jest-mock-extended';
import { when } from 'jest-when';
import { Repository } from 'typeorm';

describe('UserService', () => {
    let service: UserService;
    let mockRepository: MockProxy<Repository<User>>;

    beforeEach(async () => {
        mockRepository = mock<Repository<User>>();

        const module: TestingModule = await Test.createTestingModule({
            providers: [
                UserService,
                {
                    provide: getRepositoryToken(User),
                    useValue: mockRepository,
                },
            ],
        }).compile();

        service = module.get<UserService>(UserService);
    });

    describe('getUser', () => {
        describe('when user exists', () => {
            const mockUser = { id: 1, name: 'John' };
            beforeEach(() => {
                when(mockRepository.findOne)
                    .calledWith({ where: { id: 1 } })
                    .mockResolvedValue(mockUser);
            });
            it('should return user data', async () => {
                const result = await service.getUser(1);
                expect(result).toEqual(mockUser);
            });
        });

        describe('when user does not exist', () => {
            beforeEach(() => {
                when(mockRepository.findOne)
                    .calledWith({ where: { id: 1 } })
                    .mockResolvedValue(null);
            });
            it('should throw NotFoundException', async () => {
                await expect(service.getUser(1)).rejects.toThrow(NotFoundException);
            });
        });
    });

    describe('getAllUsers', () => {
        it('should return array of users', async () => {
            const mockUsers = [
                { id: 1, name: 'John' },
                { id: 2, name: 'Jane' },
            ];
            when(mockRepository.find).calledWith().mockResolvedValue(mockUsers);
            const result = await service.getAllUsers();
            expect(result).toEqual(mockUsers);
        });
    });

    describe('createUser', () => {
        it('should save and return new user', async () => {
            const createDto = { name: 'John' };
            const savedUser = { id: 1, ...createDto };
            when(mockRepository.save).calledWith(createDto).mockResolvedValue(savedUser);
            const result = await service.createUser(createDto);
            expect(result).toEqual(savedUser);
        });
    });
});
```
