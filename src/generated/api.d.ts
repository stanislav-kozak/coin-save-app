export interface paths {
    "/api": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["AppController_getHello"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/users/me": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch: operations["UsersController_updateMe"];
        trace?: never;
    };
    "/api/auth/signup": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["AuthController_signup"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/auth/verify-email": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["AuthController_verifyEmail"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/auth/resend-verification": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["AuthController_resendVerification"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/auth/login": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["AuthController_login"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/auth/logout": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["AuthController_logout"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/auth/refresh": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["AuthController_refresh"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/auth/me": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["AuthController_me"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/auth/google": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["AuthController_googleStart"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/auth/google/callback": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["AuthController_googleCallback"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/auth/request-password-reset": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["AuthController_requestPasswordReset"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/auth/reset-password": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["AuthController_resetPassword"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/spaces": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["SpacesController_list"];
        put?: never;
        post: operations["SpacesController_create"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/spaces/{spaceId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["SpacesController_get"];
        put?: never;
        post?: never;
        delete: operations["SpacesController_remove"];
        options?: never;
        head?: never;
        patch: operations["SpacesController_update"];
        trace?: never;
    };
    "/api/spaces/{spaceId}/members": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["SpacesController_listMembers"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/spaces/{spaceId}/members/{membershipId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete: operations["SpacesController_removeMember"];
        options?: never;
        head?: never;
        patch: operations["SpacesController_changeMemberRole"];
        trace?: never;
    };
    "/api/spaces/{spaceId}/leave": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["SpacesController_leave"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/spaces/{spaceId}/invitations": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["SpacesController_listInvitations"];
        put?: never;
        post: operations["SpacesController_invite"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/spaces/{spaceId}/invitations/{invitationId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete: operations["SpacesController_revokeInvitation"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/invitations/accept": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["InvitationsController_accept"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/currencies/rate": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["CurrenciesController_rate"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/spaces/{spaceId}/wallets": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["WalletsController_list"];
        put?: never;
        post: operations["WalletsController_create"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/spaces/{spaceId}/wallets/{walletId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["WalletsController_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch: operations["WalletsController_update"];
        trace?: never;
    };
    "/api/spaces/{spaceId}/wallets/{walletId}/adjust-balance": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Set the current balance
         * @description Adds one ADJUSTMENT transaction for the difference, dated now; nothing when the balance already matches. Past periods keep their balances, unlike changing initialBalance.
         */
        post: operations["WalletsController_adjustBalance"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/spaces/{spaceId}/wallets/{walletId}/archive": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch: operations["WalletsController_archive"];
        trace?: never;
    };
    "/api/spaces/{spaceId}/wallets/{walletId}/unarchive": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch: operations["WalletsController_unarchive"];
        trace?: never;
    };
    "/api/spaces/{spaceId}/categories": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["CategoriesController_list"];
        put?: never;
        post: operations["CategoriesController_create"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/spaces/{spaceId}/categories/reorder": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch: operations["CategoriesController_reorder"];
        trace?: never;
    };
    "/api/spaces/{spaceId}/categories/{categoryId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["CategoriesController_get"];
        put?: never;
        post?: never;
        delete: operations["CategoriesController_remove"];
        options?: never;
        head?: never;
        patch: operations["CategoriesController_update"];
        trace?: never;
    };
    "/api/spaces/{spaceId}/categories/{categoryId}/archive": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch: operations["CategoriesController_archive"];
        trace?: never;
    };
    "/api/spaces/{spaceId}/categories/{categoryId}/unarchive": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch: operations["CategoriesController_unarchive"];
        trace?: never;
    };
    "/api/spaces/{spaceId}/expenses": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["ExpensesController_list"];
        put?: never;
        post: operations["ExpensesController_create"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/spaces/{spaceId}/expenses/{expenseId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["ExpensesController_get"];
        put?: never;
        post?: never;
        delete: operations["ExpensesController_remove"];
        options?: never;
        head?: never;
        patch: operations["ExpensesController_update"];
        trace?: never;
    };
    "/api/spaces/{spaceId}/transfers": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["TransfersController_create"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/spaces/{spaceId}/transfers/{transferId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete: operations["TransfersController_remove"];
        options?: never;
        head?: never;
        patch: operations["TransfersController_update"];
        trace?: never;
    };
    "/api/spaces/{spaceId}/recurring": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["RecurringController_list"];
        put?: never;
        post: operations["RecurringController_create"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/spaces/{spaceId}/recurring/{recurringId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["RecurringController_get"];
        put?: never;
        post?: never;
        delete: operations["RecurringController_remove"];
        options?: never;
        head?: never;
        patch: operations["RecurringController_update"];
        trace?: never;
    };
    "/api/spaces/{spaceId}/recurring/{recurringId}/pause": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch: operations["RecurringController_pause"];
        trace?: never;
    };
    "/api/spaces/{spaceId}/recurring/{recurringId}/resume": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch: operations["RecurringController_resume"];
        trace?: never;
    };
    "/api/spaces/{spaceId}/analytics": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["AnalyticsController_getAnalytics"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/spaces/{spaceId}/expenses.csv": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["AnalyticsController_exportExpensesCsv"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/health": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["HealthController_check"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/ai/providers": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["AiController_listProviders"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/ai/providers/{provider}/key": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: operations["AiController_setKey"];
        post?: never;
        delete: operations["AiController_deleteKey"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/ai/providers/{provider}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch: operations["AiController_updateProvider"];
        trace?: never;
    };
    "/api/ai/test": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["AiController_test"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/spaces/{spaceId}/ai/insights": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * @deprecated
         * @description Superseded by the advisor chat (POST /spaces/{spaceId}/ai/conversations); kept until the frontend moves.
         */
        post: operations["AiInsightsController_insights"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/spaces/{spaceId}/ai/conversations": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["AiAdvisorController_list"];
        put?: never;
        /**
         * Start an advisor chat with an analysis of the period
         * @description Streams the answer as server-sent events (`text/event-stream`); read it
         *     with fetch() and a stream reader (EventSource cannot POST). Events, each
         *     `event: <name>` + `data: <JSON>`:
         *     - `start` AiStreamStartEventDto, first;
         *     - `text` AiStreamTextEventDto, the next piece of the answer;
         *     - `action` AiActionDto, a proposed change (enable its button after `done`);
         *     - `done` AiCompletionResponseDto (full text, tokens, cost), last;
         *     - `error` ErrorResponseDto, last, instead of `done`: nothing was saved.
         *     Errors before the stream starts (no key, bad period) are plain JSON
         *     responses with the status codes listed.
         */
        post: operations["AiAdvisorController_start"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/spaces/{spaceId}/ai/conversations/{conversationId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["AiAdvisorController_get"];
        put?: never;
        post?: never;
        delete: operations["AiAdvisorController_remove"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/spaces/{spaceId}/ai/conversations/{conversationId}/messages": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Ask a follow-up question
         * @description Streams the answer as server-sent events (`text/event-stream`); read it
         *     with fetch() and a stream reader (EventSource cannot POST). Events, each
         *     `event: <name>` + `data: <JSON>`:
         *     - `start` AiStreamStartEventDto, first;
         *     - `text` AiStreamTextEventDto, the next piece of the answer;
         *     - `action` AiActionDto, a proposed change (enable its button after `done`);
         *     - `done` AiCompletionResponseDto (full text, tokens, cost), last;
         *     - `error` ErrorResponseDto, last, instead of `done`: nothing was saved.
         *     Errors before the stream starts (no key, bad period) are plain JSON
         *     responses with the status codes listed.
         */
        post: operations["AiAdvisorController_ask"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/spaces/{spaceId}/ai/conversations/{conversationId}/actions/{actionId}/apply": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["AiAdvisorController_apply"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/spaces/{spaceId}/ai/assistant/conversations": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["AiAssistantController_list"];
        put?: never;
        /**
         * Start an assistant chat with a first request
         * @description Streams the answer as server-sent events (`text/event-stream`); read it
         *     with fetch() and a stream reader (EventSource cannot POST). Events, each
         *     `event: <name>` + `data: <JSON>`:
         *     - `start` AiStreamStartEventDto, first;
         *     - `text` AiStreamTextEventDto, the next piece of the answer;
         *     - `action` AiAssistantActionDto: a change already made (APPLIED, the
         *       usual realtime events are emitted too) or proposed (PENDING: enable
         *       its confirm button after `done`);
         *     - `done` AiCompletionResponseDto (full text, tokens, cost), last;
         *     - `error` ErrorResponseDto, last, instead of `done`. The chat is saved
         *       only if changes were already made (they stay made).
         *     Errors before the stream starts (no key, local model) are plain JSON
         *     responses with the status codes listed.
         */
        post: operations["AiAssistantController_start"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/spaces/{spaceId}/ai/assistant/conversations/{conversationId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["AiAssistantController_get"];
        put?: never;
        post?: never;
        delete: operations["AiAssistantController_remove"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/spaces/{spaceId}/ai/assistant/conversations/{conversationId}/messages": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Send the next request in the chat
         * @description Streams the answer as server-sent events (`text/event-stream`); read it
         *     with fetch() and a stream reader (EventSource cannot POST). Events, each
         *     `event: <name>` + `data: <JSON>`:
         *     - `start` AiStreamStartEventDto, first;
         *     - `text` AiStreamTextEventDto, the next piece of the answer;
         *     - `action` AiAssistantActionDto: a change already made (APPLIED, the
         *       usual realtime events are emitted too) or proposed (PENDING: enable
         *       its confirm button after `done`);
         *     - `done` AiCompletionResponseDto (full text, tokens, cost), last;
         *     - `error` ErrorResponseDto, last, instead of `done`. The chat is saved
         *       only if changes were already made (they stay made).
         *     Errors before the stream starts (no key, local model) are plain JSON
         *     responses with the status codes listed.
         */
        post: operations["AiAssistantController_ask"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/spaces/{spaceId}/ai/assistant/conversations/{conversationId}/actions/{actionId}/apply": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Confirm a proposed change (SET_BALANCE, ADD_INCOME, ADD_EXPENSE from a photo, DELETE_CATEGORY, SET_SPACE_CURRENCY) */
        post: operations["AiAssistantController_apply"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/oauth/requests/{requestId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** What an app asks for, for the consent page */
        get: operations["OAuthConsentController_getRequest"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/oauth/requests/{requestId}/approve": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Let the app act as the user in one space
         * @description Then navigate the browser to redirectUrl.
         */
        post: operations["OAuthConsentController_approve"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/oauth/requests/{requestId}/deny": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Refuse; then navigate the browser to redirectUrl */
        post: operations["OAuthConsentController_deny"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/oauth/grants": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Connected apps */
        get: operations["OAuthConsentController_listGrants"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/oauth/grants/{grantId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** Disconnect an app: all its tokens stop working */
        delete: operations["OAuthConsentController_deleteGrant"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
}
export type webhooks = Record<string, never>;
export interface components {
    schemas: {
        /**
         * @description Stable machine-readable code; localize on the client
         * @enum {string}
         */
        ErrorCode: "EMAIL_ALREADY_EXISTS" | "EMAIL_DELIVERY_FAILED" | "INVALID_CREDENTIALS" | "EMAIL_NOT_VERIFIED" | "INVALID_VERIFICATION_TOKEN" | "INVALID_REFRESH_TOKEN" | "REFRESH_TOKEN_REUSE_DETECTED" | "INVALID_RESET_TOKEN" | "FORBIDDEN_NOT_MEMBER" | "FORBIDDEN_NOT_OWNER" | "SPACE_NOT_FOUND" | "MEMBER_NOT_FOUND" | "ALREADY_MEMBER" | "INVALID_INVITATION_TOKEN" | "INVITATION_EMAIL_MISMATCH" | "INVITATION_NOT_FOUND" | "CANNOT_REMOVE_LAST_OWNER" | "WALLET_NOT_FOUND" | "CATEGORY_NOT_FOUND" | "CATEGORY_NAME_TAKEN" | "INVALID_REORDER" | "CURRENCY_API_UNAVAILABLE" | "CURRENCY_NOT_SUPPORTED" | "EXPENSE_NOT_FOUND" | "INVALID_OCCURRED_AT" | "INVALID_RECURRING_DATE_RANGE" | "WALLET_ARCHIVED" | "CATEGORY_ARCHIVED" | "INVALID_PERIOD" | "RECURRING_NOT_FOUND" | "NEXT_PAYMENT_DATE_IN_PAST" | "TRANSFER_NOT_FOUND" | "TRANSFER_SAME_WALLET" | "TRANSFER_AMOUNT_MISMATCH" | "EXPENSE_IS_TRANSFER" | "EXPENSE_IS_ADJUSTMENT" | "AI_PROVIDER_NOT_CONFIGURED" | "AI_PROVIDER_KEY_NOT_FOUND" | "AI_INVALID_API_KEY" | "AI_MODEL_NOT_FOUND" | "AI_RATE_LIMITED" | "AI_PROVIDER_ERROR" | "AI_CONVERSATION_NOT_FOUND" | "AI_ACTION_NOT_FOUND" | "AI_ACTION_ALREADY_APPLIED" | "AI_PROVIDER_TOOLS_UNSUPPORTED" | "AI_IMAGE_UNSUPPORTED" | "OAUTH_REQUEST_NOT_FOUND" | "OAUTH_GRANT_NOT_FOUND" | "VALIDATION_ERROR" | "HTTP_ERROR" | "INTERNAL_ERROR";
        ErrorResponseDto: {
            /** @example 404 */
            statusCode: number;
            /** @description Stable machine-readable code; localize on the client */
            code: components["schemas"]["ErrorCode"];
            /** @description Developer-facing English message */
            message: string;
            details?: {
                [key: string]: unknown;
            };
        };
        /** @enum {string} */
        UserLocale: "uk" | "en";
        UpdateMeDto: {
            /** @description Display name, trimmed; null removes it */
            name?: string | null;
            locale?: components["schemas"]["UserLocale"];
            /** @description true records the onboarding tour as completed now; false resets it so the tour shows again */
            onboardingCompleted?: boolean;
        };
        UserResponseDto: {
            id: string;
            email: string;
            /** Format: date-time */
            emailVerified: string | null;
            name: string | null;
            avatarUrl: string | null;
            /** @example uk */
            locale: string;
            /**
             * Format: date-time
             * @description When the user finished (or skipped) the onboarding tour; null shows it
             */
            onboardingCompletedAt: string | null;
            /** Format: date-time */
            createdAt: string;
            /** Format: date-time */
            updatedAt: string;
        };
        SignupDto: {
            /** @default en */
            locale: components["schemas"]["UserLocale"];
            /** Format: email */
            email: string;
            password: string;
            name?: string;
        };
        MessageResponseDto: {
            message: string;
        };
        VerifyEmailDto: {
            token: string;
        };
        ResendVerificationDto: {
            /** Format: email */
            email: string;
        };
        LoginDto: {
            /** Format: email */
            email: string;
            password: string;
        };
        AuthenticatedUserDto: {
            id: string;
            email: string;
        };
        LoginResponseDto: {
            user: components["schemas"]["AuthenticatedUserDto"];
        };
        RequestPasswordResetDto: {
            /** Format: email */
            email: string;
        };
        ResetPasswordDto: {
            token: string;
            newPassword: string;
        };
        CreateSpaceDto: {
            /** @description Language of the default categories (send the UI language); defaults to the account's language */
            locale?: components["schemas"]["UserLocale"];
            name: string;
        };
        SpaceResponseDto: {
            id: string;
            name: string;
            slug: string;
            ownerId: string;
            primaryCurrency: string;
            /**
             * @description ISO 3166-1 alpha-2, null when not set
             * @example UA
             */
            country: string | null;
            /** Format: date-time */
            createdAt: string;
            /** Format: date-time */
            updatedAt: string;
        };
        /**
         * @description Caller's role
         * @enum {string}
         */
        Role: "OWNER" | "MEMBER";
        SpaceWithRoleResponseDto: {
            id: string;
            name: string;
            slug: string;
            primaryCurrency: string;
            /**
             * @description ISO 3166-1 alpha-2, null when not set
             * @example UA
             */
            country: string | null;
            /** @description Caller's role */
            role: components["schemas"]["Role"];
            /** Format: date-time */
            createdAt: string;
            /** Format: date-time */
            updatedAt: string;
        };
        UpdateSpaceDto: {
            /**
             * @description Changing it re-converts every transaction (amountInPrimary, fxRate) at its own day's rate and category limits at today's rate, rounded.
             * @enum {string}
             */
            primaryCurrency?: "USD" | "EUR" | "GBP" | "PLN" | "CZK" | "CHF" | "CAD" | "AUD" | "JPY" | "TRY" | "RON" | "UAH" | "RUB";
            /**
             * @description ISO 3166-1 alpha-2 country where the space spends; AI advice uses it for local prices. null clears it.
             * @example UA
             */
            country?: string | null;
            name?: string;
        };
        MemberResponseDto: {
            membershipId: string;
            userId: string;
            email: string;
            name: string | null;
            avatarUrl: string | null;
            role: components["schemas"]["Role"];
            /** Format: date-time */
            joinedAt: string;
        };
        ChangeMemberRoleDto: {
            /** @enum {string} */
            role: "OWNER" | "MEMBER";
        };
        MembershipResponseDto: {
            id: string;
            userId: string;
            spaceId: string;
            role: components["schemas"]["Role"];
            /** Format: date-time */
            joinedAt: string;
        };
        InviteMemberDto: {
            /** Format: email */
            email: string;
        };
        InvitationResponseDto: {
            id: string;
            email: string;
            role: components["schemas"]["Role"];
            invitedById: string;
            /** Format: date-time */
            expiresAt: string;
            /** Format: date-time */
            createdAt: string;
        };
        AcceptInvitationDto: {
            token: string;
        };
        /** @enum {string} */
        Currency: "USD" | "EUR" | "GBP" | "PLN" | "CZK" | "CHF" | "CAD" | "AUD" | "JPY" | "TRY" | "RON" | "UAH" | "RUB";
        CurrencyRateResponseDto: {
            from: components["schemas"]["Currency"];
            to: components["schemas"]["Currency"];
            /**
             * Format: decimal
             * @description 1 unit of `from` in `to`
             * @example 0.0241
             */
            rate: string;
            /**
             * @description Day (Kyiv) the rate applies to
             * @example 2026-10-08
             */
            date: string;
        };
        CreateWalletDto: {
            /**
             * @description Emoji or icon id
             * @example 💳
             */
            icon?: string;
            /**
             * @description Hex color
             * @example #F97350
             */
            color?: string;
            /**
             * @description Up to 4 decimal places; may be negative (e.g. a credit card)
             * @example 1250.5
             */
            initialBalance: number;
            name: string;
            /** @enum {string} */
            currency: "USD" | "EUR" | "GBP" | "PLN" | "CZK" | "CHF" | "CAD" | "AUD" | "JPY" | "TRY" | "RON" | "UAH" | "RUB";
        };
        WalletResponseDto: {
            id: string;
            spaceId: string;
            name: string;
            /** @description ISO 4217 currency code */
            currency: string;
            icon: string | null;
            color: string | null;
            /**
             * Format: decimal
             * @example 1250.5
             */
            initialBalance: string;
            /**
             * Format: decimal
             * @description initialBalance plus incomes minus expenses
             * @example 1250.5
             */
            balance: string;
            archived: boolean;
            /** Format: date-time */
            createdAt: string;
            /** Format: date-time */
            updatedAt: string;
        };
        UpdateWalletDto: {
            /**
             * @description Emoji or icon id; omit to keep, null resets to the default
             * @example 💳
             */
            icon?: string | null;
            /**
             * @description Hex color; omit to keep, null resets to the default
             * @example #F97350
             */
            color?: string | null;
            /**
             * @description Up to 4 decimal places; may be negative (e.g. a credit card)
             * @example 1250.5
             */
            initialBalance?: number;
            /** @description Converts initialBalance, every transaction's amount and every recurring rule's amount at today's rate (4 dp); amounts in the space currency stay. Cannot be combined with initialBalance. */
            currency?: components["schemas"]["Currency"];
            name?: string;
        };
        AdjustBalanceDto: {
            /**
             * @description The balance the wallet should have now, in its currency. Up to 4 decimal places; may be negative
             * @example 1250.5
             */
            targetBalance: number;
            note?: string;
        };
        CreateCategoryDto: {
            /**
             * @description Emoji or icon id
             * @example 💳
             */
            icon?: string;
            /**
             * @description Hex color
             * @example #F97350
             */
            color?: string;
            /** @example 12.5 */
            monthlyLimit?: number;
            /** @description Currency of this category's budget; null follows the space. Changing it converts monthlyLimit at today's rate (whole units) unless monthlyLimit is sent too, taken as given in the new currency. */
            currency?: components["schemas"]["Currency"] | null;
            name: string;
        };
        CategoryResponseDto: {
            id: string;
            spaceId: string;
            name: string;
            icon: string | null;
            color: string | null;
            /**
             * Format: decimal
             * @description In `currency`, or the space currency when that is null
             * @example 1250.5
             */
            monthlyLimit: string | null;
            /** @description Own budget currency; null follows the space */
            currency: components["schemas"]["Currency"] | null;
            archived: boolean;
            sortOrder: number;
            /** Format: date-time */
            createdAt: string;
            /** Format: date-time */
            updatedAt: string;
        };
        ReorderCategoriesDto: {
            orderedIds: string[];
        };
        UpdateCategoryDto: {
            /**
             * @description Emoji or icon id; omit to keep, null resets to the default
             * @example 💳
             */
            icon?: string | null;
            /**
             * @description Hex color; omit to keep, null resets to the default
             * @example #F97350
             */
            color?: string | null;
            /**
             * @description Omit to keep the current limit; null removes it
             * @example 12.5
             */
            monthlyLimit?: number | null;
            /** @description Currency of this category's budget; null follows the space. Changing it converts monthlyLimit at today's rate (whole units) unless monthlyLimit is sent too, taken as given in the new currency. */
            currency?: components["schemas"]["Currency"] | null;
            name?: string;
        };
        /** @enum {string} */
        EntryType: "EXPENSE" | "INCOME";
        CreateExpenseDto: {
            type: components["schemas"]["EntryType"];
            /** @example 12.5 */
            amount: number;
            walletId: string;
            categoryId?: string;
            occurredAt: string;
            note?: string;
        };
        /**
         * @description TRANSFER moves money between two wallets: not an expense or income, excluded from totals, categories and budgets. ADJUSTMENT corrects a wallet balance: signed amount (negative lowers it), no category, excluded from totals the same way; it can be deleted but not edited
         * @enum {string}
         */
        TransactionType: "EXPENSE" | "INCOME" | "TRANSFER" | "ADJUSTMENT";
        ExpenseResponseDto: {
            id: string;
            spaceId: string;
            walletId: string;
            categoryId: string | null;
            /** @description TRANSFER moves money between two wallets: not an expense or income, excluded from totals, categories and budgets. ADJUSTMENT corrects a wallet balance: signed amount (negative lowers it), no category, excluded from totals the same way; it can be deleted but not edited */
            type: components["schemas"]["TransactionType"];
            /**
             * Format: decimal
             * @description In walletCurrency; negative only for an ADJUSTMENT
             * @example 1250.5
             */
            amount: string;
            walletCurrency: string;
            /**
             * Format: decimal
             * @description In the space's primary currency
             * @example 1250.5
             */
            amountInPrimary: string;
            /**
             * Format: decimal
             * @description Exchange rate used for conversion
             * @example 1250.5
             */
            fxRate: string;
            /** @description TRANSFER only: destination wallet (walletId is the source); null otherwise */
            toWalletId: string | null;
            /** @description TRANSFER only: destination wallet name (even if archived) */
            toWalletName: string | null;
            /**
             * Format: decimal
             * @description TRANSFER only: amount received, in toWalletCurrency
             * @example 1250.5
             */
            toAmount: string | null;
            /** @description TRANSFER only: destination wallet currency (snapshot) */
            toWalletCurrency: string | null;
            note: string | null;
            /** Format: date-time */
            occurredAt: string;
            createdById: string;
            recurringId: string | null;
            /** Format: date-time */
            createdAt: string;
            /** Format: date-time */
            updatedAt: string;
        };
        UpdateExpenseDto: {
            /** @description Omit to keep; null makes the expense uncategorized */
            categoryId?: string | null;
            /** @example 12.5 */
            amount?: number;
            /** @description Omit to keep; null removes the note */
            note?: string | null;
            walletId?: string;
            occurredAt?: string;
        };
        CreateTransferDto: {
            /**
             * @description Amount sent, in the source wallet currency
             * @example 12.5
             */
            amount: number;
            /**
             * @description Amount received, in the destination wallet currency. Omitted: converted at occurredAt's rate. Wallets in the same currency: must equal amount (else TRANSFER_AMOUNT_MISMATCH) or be omitted.
             * @example 12.5
             */
            toAmount?: number;
            note?: string;
            fromWalletId: string;
            toWalletId: string;
            occurredAt: string;
        };
        UpdateTransferDto: {
            /** @example 12.5 */
            amount?: number;
            /**
             * @description Amount received, in the destination wallet currency. Omitted while amount or a wallet changes: converted again at the rate of the transfer date (equals amount for wallets in the same currency).
             * @example 12.5
             */
            toAmount?: number;
            /** @description Omit to keep; null removes the note */
            note?: string | null;
            fromWalletId?: string;
            toWalletId?: string;
            occurredAt?: string;
        };
        CreateRecurringTransactionDto: {
            type: components["schemas"]["EntryType"];
            /** @example 12.5 */
            amount: number;
            walletId: string;
            categoryId?: string;
            name: string;
            note?: string;
            frequency: string;
            dayOfMonth: number;
            startDate: string;
            endDate?: string;
        };
        /** @enum {string} */
        RecurringFrequency: "MONTHLY";
        RecurringTransactionResponseDto: {
            id: string;
            spaceId: string;
            walletId: string;
            categoryId: string | null;
            type: components["schemas"]["TransactionType"];
            /**
             * Format: decimal
             * @example 1250.5
             */
            amount: string;
            currency: string;
            name: string;
            note: string | null;
            frequency: components["schemas"]["RecurringFrequency"];
            dayOfMonth: number;
            /** Format: date-time */
            startDate: string;
            /** Format: date-time */
            endDate: string | null;
            /** Format: date-time */
            lastGeneratedAt: string | null;
            active: boolean;
            createdById: string;
            /** Format: date-time */
            createdAt: string;
            /** Format: date-time */
            updatedAt: string;
        };
        UpdateRecurringTransactionDto: {
            /** @example 12.5 */
            amount?: number;
            /**
             * Format: date
             * @description Moves the next payment to this calendar day (YYYY-MM-DD), which must be tomorrow or later in the `tz` time zone. Later payments then fall on this day's number (it overrides `dayOfMonth`); payments already recorded stay as they are. Earlier dates fail with NEXT_PAYMENT_DATE_IN_PAST.
             * @example 2026-12-20
             */
            nextPaymentDate?: string;
            walletId?: string;
            categoryId?: string | null;
            name?: string;
            note?: string;
            dayOfMonth?: number;
            endDate?: string | null;
        };
        AnalyticsPeriodDto: {
            /** @example 2026-09-01 */
            from: string;
            /** @example 2026-09-30 */
            to: string;
        };
        AnalyticsByCategoryDto: {
            /** @description null for the "Uncategorized" bucket */
            categoryId: string | null;
            name: string;
            icon: string | null;
            color: string | null;
            /**
             * Format: decimal
             * @description In the space currency
             * @example 1250.5
             */
            spent: string;
            /** @description The category's budget currency (the space's if it has none) */
            currency: components["schemas"]["Currency"];
            /**
             * Format: decimal
             * @description Spent in `currency`: each expense converted at its own day's rate (equals `spent` when `currency` is the space currency)
             * @example 1250.5
             */
            spentInCurrency: string;
            /**
             * Format: decimal
             * @description In `currency`
             * @example 1250.5
             */
            limit: string | null;
            /** @description spent / limit as a rounded percentage; 0 when no limit */
            pct: number;
        };
        AnalyticsByDayDto: {
            /** @example 2026-09-15 */
            date: string;
            /**
             * Format: decimal
             * @example 1250.5
             */
            expense: string;
            /**
             * Format: decimal
             * @example 1250.5
             */
            income: string;
        };
        AnalyticsExpenseItemDto: {
            id: string;
            type: components["schemas"]["TransactionType"];
            /**
             * Format: decimal
             * @example 1250.5
             */
            amount: string;
            walletCurrency: string;
            /**
             * Format: decimal
             * @example 1250.5
             */
            amountInPrimary: string;
            /**
             * Format: decimal
             * @example 1250.5
             */
            fxRate: string;
            note: string | null;
            /** Format: date-time */
            occurredAt: string;
            walletId: string;
            walletName: string;
            /** @description TRANSFER only: destination wallet; null otherwise */
            toWalletId: string | null;
            /** @description TRANSFER only: destination wallet name */
            toWalletName: string | null;
            /**
             * Format: decimal
             * @description TRANSFER only: amount received, in toWalletCurrency
             * @example 1250.5
             */
            toAmount: string | null;
            /** @description TRANSFER only: destination wallet currency */
            toWalletCurrency: string | null;
            categoryId: string | null;
            /** @description Empty for a TRANSFER or an ADJUSTMENT */
            categoryName: string;
            createdById: string;
            createdByName: string;
        };
        AnalyticsResponseDto: {
            /** @description The space's primary currency */
            currency: string;
            period: components["schemas"]["AnalyticsPeriodDto"];
            /**
             * @description Time zone the period and byDay dates were computed in
             * @example Europe/Kyiv
             */
            timeZone: string;
            /**
             * Format: decimal
             * @example 1250.5
             */
            totalExpense: string;
            /**
             * Format: decimal
             * @example 1250.5
             */
            totalIncome: string;
            /**
             * Format: decimal
             * @example 1250.5
             */
            previousPeriodExpense: string;
            /**
             * Format: decimal
             * @example 1250.5
             */
            previousPeriodIncome: string;
            byCategory: components["schemas"]["AnalyticsByCategoryDto"][];
            byDay: components["schemas"]["AnalyticsByDayDto"][];
            expenses: components["schemas"]["AnalyticsExpenseItemDto"][];
        };
        HealthDbStatusDto: {
            /** @enum {string} */
            status: "up" | "down";
            error?: string;
        };
        HealthResponseDto: {
            /** @enum {string} */
            status: "ok" | "error";
            db: components["schemas"]["HealthDbStatusDto"];
            /** @description Process uptime in seconds */
            uptime: number;
        };
        /** @enum {string} */
        AiProvider: "OPENAI" | "ANTHROPIC" | "GOOGLE" | "OLLAMA";
        AiModelOptionDto: {
            /** @example gpt-5.4-mini */
            id: string;
            /** @description Exactly one per provider */
            isDefault: boolean;
            /**
             * Format: decimal
             * @description USD per 1M input tokens; null when unknown, 0 for OLLAMA
             * @example 1250.5
             */
            inputPerMTok: string | null;
            /**
             * Format: decimal
             * @description USD per 1M output tokens; null when unknown, 0 for OLLAMA
             * @example 1250.5
             */
            outputPerMTok: string | null;
        };
        AiProviderStatusDto: {
            provider: components["schemas"]["AiProvider"];
            /** @description false for OLLAMA, the free model hosted with the app */
            requiresKey: boolean;
            /** @description A key is stored, or (OLLAMA) the server runs the model */
            available: boolean;
            /**
             * @description Last 4 characters of the stored key
             * @example x9Qz
             */
            keyHint: string | null;
            /**
             * @description Model in use
             * @example claude-haiku-5-5
             */
            model: string;
            /** @description Models to offer in a picker, in display order, the default first. `model` may be one outside this list */
            models: components["schemas"]["AiModelOptionDto"][];
        };
        /** @enum {string} */
        AiKeyProvider: "ANTHROPIC" | "OPENAI" | "GOOGLE";
        SetAiProviderKeyDto: {
            /** @description Stored encrypted; never returned by the API */
            apiKey: string;
            /**
             * @description Model id to use instead of the provider's default; null resets
             * @example claude-sonnet-5-5
             */
            model?: string | null;
        };
        UpdateAiProviderDto: {
            /**
             * @description Model id for this provider's stored key; null resets to the default. Ids outside `models` are accepted: check them with POST /ai/test
             * @example gpt-6.1-terra
             */
            model: string | null;
        };
        AiTestRequestDto: {
            /** @description Omit to use the key saved last, or the free local model when there is none */
            provider?: components["schemas"]["AiProvider"];
        };
        AiCompletionResponseDto: {
            /** @description The model answer, plain text */
            text: string;
            provider: components["schemas"]["AiProvider"];
            /** @example claude-haiku-5-5 */
            model: string;
            inputTokens: number | null;
            outputTokens: number | null;
            /**
             * Format: decimal
             * @description Estimated cost in USD, billed by the provider to the key owner; 0 for the local model, null when the model price is unknown
             * @example 1250.5
             */
            costUsd: string | null;
            durationMs: number;
        };
        AiInsightsRequestDto: {
            /** @example 2026-12-01 */
            from: string;
            /** @example 2026-12-31 */
            to: string;
            /**
             * @description IANA time zone for day boundaries of from/to (the browser's zone). Defaults to Europe/Kyiv.
             * @default Europe/Kyiv
             * @example Europe/Kyiv
             */
            tz: string;
            /** @description Omit to use the key saved last, or the free local model when there is none */
            provider?: components["schemas"]["AiProvider"];
        };
        AiStreamStartEventDto: {
            conversationId: string;
            messageId: string;
        };
        AiStreamTextEventDto: {
            delta: string;
        };
        /** @enum {string} */
        AiActionType: "SET_LIMIT" | "SPLIT_CATEGORY" | "CREATE_CATEGORY" | "CREATE_WALLET" | "CREATE_RECURRING" | "SET_BALANCE" | "ADD_INCOME" | "ARCHIVE_CATEGORY" | "UNARCHIVE_CATEGORY" | "DELETE_CATEGORY" | "RENAME_SPACE" | "SET_SPACE_CURRENCY" | "ADD_EXPENSE";
        /** @enum {string} */
        AiActionStatus: "PENDING" | "APPLIED";
        AiSplitPartDto: {
            name: string;
            /**
             * Format: decimal
             * @description In `currency`
             * @example 1250.5
             */
            monthlyLimit: string | null;
        };
        AiActionDto: {
            id: string;
            type: components["schemas"]["AiActionType"];
            status: components["schemas"]["AiActionStatus"];
            /** @description null when the category was deleted since */
            categoryId: string | null;
            /** @description The category name when it was proposed */
            categoryName: string;
            /** @description One sentence, in the answer language */
            reason: string;
            /**
             * @description Currency of the limits
             * @example UAH
             */
            currency: string;
            /**
             * Format: decimal
             * @description SET_LIMIT: the proposed limit; null for SPLIT_CATEGORY
             * @example 1250.5
             */
            monthlyLimit: string | null;
            /**
             * Format: decimal
             * @description SET_LIMIT: the limit when proposed (null = none)
             * @example 1250.5
             */
            previousLimit: string | null;
            /** @description SPLIT_CATEGORY: categories to create; empty for SET_LIMIT */
            categories: components["schemas"]["AiSplitPartDto"][];
            /** Format: date-time */
            appliedAt: string | null;
        };
        AiConversationDto: {
            id: string;
            /** @example 2026-12-01 */
            periodFrom: string;
            /** @example 2026-12-31 */
            periodTo: string;
            /** @example Europe/Kyiv */
            timeZone: string;
            /** @description Start of the first answer, for the list */
            preview: string;
            /** Format: date-time */
            createdAt: string;
            /** Format: date-time */
            updatedAt: string;
        };
        /** @enum {string} */
        AiMessageRole: "USER" | "ASSISTANT";
        AiMessageDto: {
            id: string;
            role: components["schemas"]["AiMessageRole"];
            /** @description Plain text, bullets start with "- " */
            content: string;
            actions: components["schemas"]["AiActionDto"][];
            /** Format: date-time */
            createdAt: string;
        };
        AiConversationDetailDto: {
            id: string;
            /** @example 2026-12-01 */
            periodFrom: string;
            /** @example 2026-12-31 */
            periodTo: string;
            /** @example Europe/Kyiv */
            timeZone: string;
            /** @description Start of the first answer, for the list */
            preview: string;
            /** Format: date-time */
            createdAt: string;
            /** Format: date-time */
            updatedAt: string;
            messages: components["schemas"]["AiMessageDto"][];
        };
        AiAskRequestDto: {
            content: string;
            /** @description Omit to use the key saved last, or the free local model when there is none */
            provider?: components["schemas"]["AiProvider"];
        };
        AiAssistantMessageRequestDto: {
            /** @description The request; may be empty only when images are attached */
            content?: string;
            /**
             * @description IANA time zone for day boundaries of from/to (the browser's zone). Defaults to Europe/Kyiv.
             * @default Europe/Kyiv
             * @example Europe/Kyiv
             */
            tz: string;
            /** @description Omit to use the key saved last. The local model (OLLAMA) cannot use tools: AI_PROVIDER_TOOLS_UNSUPPORTED */
            provider?: components["schemas"]["AiProvider"];
        };
        AiAssistantActionDto: {
            id: string;
            type: components["schemas"]["AiActionType"];
            status: components["schemas"]["AiActionStatus"];
            /** @description The wallet acted on or created; null once deleted */
            walletId: string | null;
            /** @description The category acted on or created; null once deleted */
            categoryId: string | null;
            /** @description ADD_EXPENSE/ADD_INCOME: the transaction recorded; null while proposed and once it is deleted */
            expenseId: string | null;
            /** @description CREATE_RECURRING: the payment created */
            recurringId: string | null;
            /** @description CREATE_*: name of what was created */
            name: string | null;
            walletName: string | null;
            categoryName: string | null;
            /**
             * Format: decimal
             * @description SET_LIMIT/CREATE_CATEGORY: limit; CREATE_WALLET: initial balance; SET_BALANCE: target balance; ADD_INCOME/ADD_EXPENSE/CREATE_RECURRING: amount
             * @example 1250.5
             */
            amount: string | null;
            /**
             * Format: decimal
             * @description SET_LIMIT: the limit before; SET_BALANCE: the balance before
             * @example 1250.5
             */
            previousAmount: string | null;
            /** @example UAH */
            currency: string | null;
            /**
             * @description ADD_INCOME/ADD_EXPENSE: the day; CREATE_RECURRING: start date
             * @example 2026-12-22
             */
            date: string | null;
            /** @description CREATE_RECURRING */
            dayOfMonth: number | null;
            /**
             * @description CREATE_RECURRING: expense or income; ADD_INCOME: INCOME; ADD_EXPENSE: EXPENSE
             * @enum {string|null}
             */
            transactionType: "EXPENSE" | "INCOME" | null;
            /** @description DELETE_CATEGORY: transactions left without a category; SET_SPACE_CURRENCY: transactions re-converted (counted at proposal, recounted when applied) */
            transactionCount: number | null;
            /** @description DELETE_CATEGORY: recurring payments left without a category */
            recurringCount: number | null;
            /** @description RENAME_SPACE: the name before (the new one is in name); SET_SPACE_CURRENCY: the currency before (the new one is in currency) */
            previousValue: string | null;
            /** @description ADD_EXPENSE/ADD_INCOME: the note recorded with it */
            note: string | null;
            /** Format: date-time */
            appliedAt: string | null;
        };
        AiAssistantMessageFormDto: {
            /** @description The request; may be empty only when images are attached */
            content?: string;
            /**
             * @description IANA time zone for day boundaries of from/to (the browser's zone). Defaults to Europe/Kyiv.
             * @default Europe/Kyiv
             * @example Europe/Kyiv
             */
            tz: string;
            /** @description Omit to use the key saved last. The local model (OLLAMA) cannot use tools: AI_PROVIDER_TOOLS_UNSUPPORTED */
            provider?: components["schemas"]["AiProvider"];
            /** @description JPEG, PNG, WebP or GIF, at most 5 MB each (convert HEIC to JPEG first). Sent to the model only, never stored. Expenses read from them come as cards to confirm. */
            images?: string[];
        };
        AiAssistantConversationDto: {
            id: string;
            /** @example Europe/Kyiv */
            timeZone: string;
            /** @description Start of the first question, for the list */
            preview: string;
            /** Format: date-time */
            createdAt: string;
            /** Format: date-time */
            updatedAt: string;
        };
        AiAssistantMessageDto: {
            id: string;
            role: components["schemas"]["AiMessageRole"];
            /** @description Plain text */
            content: string;
            /** @description USER: photos that were attached (not kept, so not shown) */
            imageCount: number;
            actions: components["schemas"]["AiAssistantActionDto"][];
            /** Format: date-time */
            createdAt: string;
        };
        AiAssistantConversationDetailDto: {
            id: string;
            /** @example Europe/Kyiv */
            timeZone: string;
            /** @description Start of the first question, for the list */
            preview: string;
            /** Format: date-time */
            createdAt: string;
            /** Format: date-time */
            updatedAt: string;
            messages: components["schemas"]["AiAssistantMessageDto"][];
        };
        OAuthSpaceChoiceDto: {
            id: string;
            name: string;
            role: components["schemas"]["Role"];
        };
        OAuthAuthorizationRequestDto: {
            id: string;
            /** @description Self-declared by the app when it registered: show it together with redirectHost */
            clientName: string;
            clientUri: string | null;
            /** @description Where the user is sent back after answering */
            redirectUri: string;
            /**
             * @description Host of redirectUri: show it prominently
             * @example claude.ai
             */
            redirectHost: string;
            /** @description The app runs on this computer (localhost redirect): any local program could claim this name, warn the user */
            isLocalhost: boolean;
            /** @example coinsave */
            scope: string;
            /** Format: date-time */
            expiresAt: string;
            /** @description The spaces the user can give access to (one per approval) */
            spaces: components["schemas"]["OAuthSpaceChoiceDto"][];
        };
        OAuthApproveRequestDto: {
            /** @description The one space the app may act in */
            spaceId: string;
        };
        OAuthRedirectDto: {
            /** @description Navigate the browser here (window.location) to finish */
            redirectUrl: string;
        };
        OAuthGrantDto: {
            id: string;
            clientName: string;
            clientUri: string | null;
            spaceId: string;
            spaceName: string;
            /** @example coinsave */
            scope: string;
            /** Format: date-time */
            createdAt: string;
            /** Format: date-time */
            lastUsedAt: string | null;
        };
    };
    responses: never;
    parameters: never;
    requestBodies: never;
    headers: never;
    pathItems: never;
}
export type $defs = Record<string, never>;
export interface operations {
    AppController_getHello: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": string;
                };
            };
        };
    };
    UsersController_updateMe: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UpdateMeDto"];
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UserResponseDto"];
                };
            };
            /** @description Codes: VALIDATION_ERROR */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: HTTP_ERROR */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    AuthController_signup: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SignupDto"];
            };
        };
        responses: {
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MessageResponseDto"];
                };
            };
            /** @description Codes: VALIDATION_ERROR */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: EMAIL_ALREADY_EXISTS */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: HTTP_ERROR */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: EMAIL_DELIVERY_FAILED */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    AuthController_verifyEmail: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["VerifyEmailDto"];
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MessageResponseDto"];
                };
            };
            /** @description Codes: VALIDATION_ERROR, INVALID_VERIFICATION_TOKEN */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: HTTP_ERROR */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    AuthController_resendVerification: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ResendVerificationDto"];
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MessageResponseDto"];
                };
            };
            /** @description Codes: VALIDATION_ERROR */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: HTTP_ERROR */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    AuthController_login: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["LoginDto"];
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["LoginResponseDto"];
                };
            };
            /** @description Codes: INVALID_CREDENTIALS, HTTP_ERROR */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: EMAIL_NOT_VERIFIED */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: HTTP_ERROR */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    AuthController_logout: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MessageResponseDto"];
                };
            };
        };
    };
    AuthController_refresh: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MessageResponseDto"];
                };
            };
            /** @description Codes: INVALID_REFRESH_TOKEN, REFRESH_TOKEN_REUSE_DETECTED */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    AuthController_me: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UserResponseDto"];
                };
            };
            /** @description Codes: HTTP_ERROR */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    AuthController_googleStart: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Redirects to Google OAuth consent */
            302: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    AuthController_googleCallback: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Sets auth cookies and redirects to the frontend; on failure redirects to /login?error=GOOGLE_AUTH_FAILED (or / when a session already exists) */
            302: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    AuthController_requestPasswordReset: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["RequestPasswordResetDto"];
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MessageResponseDto"];
                };
            };
            /** @description Codes: VALIDATION_ERROR */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: HTTP_ERROR */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    AuthController_resetPassword: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ResetPasswordDto"];
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MessageResponseDto"];
                };
            };
            /** @description Codes: VALIDATION_ERROR, INVALID_RESET_TOKEN */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: HTTP_ERROR */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    SpacesController_list: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SpaceWithRoleResponseDto"][];
                };
            };
            /** @description Codes: HTTP_ERROR */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    SpacesController_create: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CreateSpaceDto"];
            };
        };
        responses: {
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SpaceResponseDto"];
                };
            };
            /** @description Codes: VALIDATION_ERROR */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: HTTP_ERROR */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    SpacesController_get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                spaceId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SpaceResponseDto"];
                };
            };
            /** @description Codes: HTTP_ERROR */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: FORBIDDEN_NOT_MEMBER */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    SpacesController_remove: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                spaceId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Codes: HTTP_ERROR */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: FORBIDDEN_NOT_MEMBER, FORBIDDEN_NOT_OWNER */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    SpacesController_update: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                spaceId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UpdateSpaceDto"];
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SpaceResponseDto"];
                };
            };
            /** @description Codes: VALIDATION_ERROR */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: HTTP_ERROR */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: FORBIDDEN_NOT_MEMBER, FORBIDDEN_NOT_OWNER */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: CURRENCY_API_UNAVAILABLE */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    SpacesController_listMembers: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                spaceId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MemberResponseDto"][];
                };
            };
            /** @description Codes: HTTP_ERROR */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: FORBIDDEN_NOT_MEMBER */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    SpacesController_removeMember: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                spaceId: string;
                membershipId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Codes: HTTP_ERROR */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: FORBIDDEN_NOT_MEMBER, FORBIDDEN_NOT_OWNER, CANNOT_REMOVE_LAST_OWNER */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: MEMBER_NOT_FOUND */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    SpacesController_changeMemberRole: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                spaceId: string;
                membershipId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ChangeMemberRoleDto"];
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MembershipResponseDto"];
                };
            };
            /** @description Codes: VALIDATION_ERROR */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: HTTP_ERROR */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: FORBIDDEN_NOT_MEMBER, FORBIDDEN_NOT_OWNER, CANNOT_REMOVE_LAST_OWNER */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: MEMBER_NOT_FOUND */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    SpacesController_leave: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                spaceId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MessageResponseDto"];
                };
            };
            /** @description Codes: HTTP_ERROR */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: FORBIDDEN_NOT_MEMBER, CANNOT_REMOVE_LAST_OWNER */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    SpacesController_listInvitations: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                spaceId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["InvitationResponseDto"][];
                };
            };
            /** @description Codes: HTTP_ERROR */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: FORBIDDEN_NOT_MEMBER */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    SpacesController_invite: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                spaceId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["InviteMemberDto"];
            };
        };
        responses: {
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MessageResponseDto"];
                };
            };
            /** @description Codes: VALIDATION_ERROR */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: HTTP_ERROR */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: FORBIDDEN_NOT_MEMBER */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: ALREADY_MEMBER */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    SpacesController_revokeInvitation: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                spaceId: string;
                invitationId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Codes: HTTP_ERROR */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: FORBIDDEN_NOT_MEMBER, FORBIDDEN_NOT_OWNER */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: INVITATION_NOT_FOUND */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    InvitationsController_accept: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AcceptInvitationDto"];
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MembershipResponseDto"];
                };
            };
            /** @description Codes: VALIDATION_ERROR, INVALID_INVITATION_TOKEN */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: HTTP_ERROR */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: INVITATION_EMAIL_MISMATCH */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: ALREADY_MEMBER */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    CurrenciesController_rate: {
        parameters: {
            query: {
                from: components["schemas"]["Currency"];
                to: components["schemas"]["Currency"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CurrencyRateResponseDto"];
                };
            };
            /** @description Codes: VALIDATION_ERROR */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: HTTP_ERROR */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: CURRENCY_API_UNAVAILABLE */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    WalletsController_list: {
        parameters: {
            query?: {
                includeArchived?: boolean;
            };
            header?: never;
            path: {
                spaceId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WalletResponseDto"][];
                };
            };
            /** @description Codes: VALIDATION_ERROR */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: HTTP_ERROR */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: FORBIDDEN_NOT_MEMBER */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    WalletsController_create: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                spaceId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CreateWalletDto"];
            };
        };
        responses: {
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WalletResponseDto"];
                };
            };
            /** @description Codes: VALIDATION_ERROR */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: HTTP_ERROR */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: FORBIDDEN_NOT_MEMBER */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    WalletsController_get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                spaceId: string;
                walletId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WalletResponseDto"];
                };
            };
            /** @description Codes: HTTP_ERROR */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: FORBIDDEN_NOT_MEMBER */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: WALLET_NOT_FOUND */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    WalletsController_update: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                spaceId: string;
                walletId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UpdateWalletDto"];
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WalletResponseDto"];
                };
            };
            /** @description Codes: VALIDATION_ERROR */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: HTTP_ERROR */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: FORBIDDEN_NOT_MEMBER */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: WALLET_NOT_FOUND */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: WALLET_ARCHIVED */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: CURRENCY_API_UNAVAILABLE */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    WalletsController_adjustBalance: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                spaceId: string;
                walletId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AdjustBalanceDto"];
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WalletResponseDto"];
                };
            };
            /** @description Codes: VALIDATION_ERROR */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: HTTP_ERROR */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: FORBIDDEN_NOT_MEMBER */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: WALLET_NOT_FOUND */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: WALLET_ARCHIVED */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: CURRENCY_API_UNAVAILABLE */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    WalletsController_archive: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                spaceId: string;
                walletId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WalletResponseDto"];
                };
            };
            /** @description Codes: HTTP_ERROR */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: FORBIDDEN_NOT_MEMBER */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: WALLET_NOT_FOUND */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    WalletsController_unarchive: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                spaceId: string;
                walletId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WalletResponseDto"];
                };
            };
            /** @description Codes: HTTP_ERROR */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: FORBIDDEN_NOT_MEMBER */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: WALLET_NOT_FOUND */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    CategoriesController_list: {
        parameters: {
            query?: {
                includeArchived?: boolean;
            };
            header?: never;
            path: {
                spaceId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CategoryResponseDto"][];
                };
            };
            /** @description Codes: VALIDATION_ERROR */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: HTTP_ERROR */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: FORBIDDEN_NOT_MEMBER */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    CategoriesController_create: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                spaceId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CreateCategoryDto"];
            };
        };
        responses: {
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CategoryResponseDto"];
                };
            };
            /** @description Codes: VALIDATION_ERROR */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: HTTP_ERROR */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: FORBIDDEN_NOT_MEMBER */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: CATEGORY_NAME_TAKEN */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    CategoriesController_reorder: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                spaceId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ReorderCategoriesDto"];
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CategoryResponseDto"][];
                };
            };
            /** @description Codes: VALIDATION_ERROR, INVALID_REORDER */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: HTTP_ERROR */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: FORBIDDEN_NOT_MEMBER */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    CategoriesController_get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                spaceId: string;
                categoryId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CategoryResponseDto"];
                };
            };
            /** @description Codes: HTTP_ERROR */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: FORBIDDEN_NOT_MEMBER */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: CATEGORY_NOT_FOUND */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    CategoriesController_remove: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                spaceId: string;
                categoryId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Codes: HTTP_ERROR */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: FORBIDDEN_NOT_MEMBER */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: CATEGORY_NOT_FOUND */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    CategoriesController_update: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                spaceId: string;
                categoryId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UpdateCategoryDto"];
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CategoryResponseDto"];
                };
            };
            /** @description Codes: VALIDATION_ERROR */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: HTTP_ERROR */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: FORBIDDEN_NOT_MEMBER */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: CATEGORY_NOT_FOUND */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: CATEGORY_NAME_TAKEN */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: CURRENCY_API_UNAVAILABLE */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    CategoriesController_archive: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                spaceId: string;
                categoryId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CategoryResponseDto"];
                };
            };
            /** @description Codes: HTTP_ERROR */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: FORBIDDEN_NOT_MEMBER */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: CATEGORY_NOT_FOUND */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    CategoriesController_unarchive: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                spaceId: string;
                categoryId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CategoryResponseDto"];
                };
            };
            /** @description Codes: HTTP_ERROR */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: FORBIDDEN_NOT_MEMBER */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: CATEGORY_NOT_FOUND */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    ExpensesController_list: {
        parameters: {
            query?: {
                /** @description IANA time zone for day boundaries of from/to (the browser's zone). Defaults to Europe/Kyiv. */
                tz?: string;
                walletId?: string;
                categoryId?: string;
                type?: "EXPENSE" | "INCOME" | "TRANSFER" | "ADJUSTMENT";
                from?: string;
                to?: string;
            };
            header?: never;
            path: {
                spaceId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ExpenseResponseDto"][];
                };
            };
            /** @description Codes: VALIDATION_ERROR */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: HTTP_ERROR */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: FORBIDDEN_NOT_MEMBER */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    ExpensesController_create: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                spaceId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CreateExpenseDto"];
            };
        };
        responses: {
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ExpenseResponseDto"];
                };
            };
            /** @description Codes: VALIDATION_ERROR, INVALID_OCCURRED_AT, CURRENCY_NOT_SUPPORTED */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: HTTP_ERROR */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: FORBIDDEN_NOT_MEMBER */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: WALLET_NOT_FOUND, CATEGORY_NOT_FOUND */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: WALLET_ARCHIVED, CATEGORY_ARCHIVED */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: CURRENCY_API_UNAVAILABLE */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    ExpensesController_get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                spaceId: string;
                expenseId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ExpenseResponseDto"];
                };
            };
            /** @description Codes: HTTP_ERROR */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: FORBIDDEN_NOT_MEMBER */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: EXPENSE_NOT_FOUND */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    ExpensesController_remove: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                spaceId: string;
                expenseId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Codes: HTTP_ERROR */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: FORBIDDEN_NOT_MEMBER */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: EXPENSE_NOT_FOUND */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    ExpensesController_update: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                spaceId: string;
                expenseId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UpdateExpenseDto"];
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ExpenseResponseDto"];
                };
            };
            /** @description Codes: VALIDATION_ERROR, INVALID_OCCURRED_AT, CURRENCY_NOT_SUPPORTED */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: HTTP_ERROR */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: FORBIDDEN_NOT_MEMBER */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: EXPENSE_NOT_FOUND, WALLET_NOT_FOUND, CATEGORY_NOT_FOUND */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: WALLET_ARCHIVED, CATEGORY_ARCHIVED, EXPENSE_IS_TRANSFER, EXPENSE_IS_ADJUSTMENT */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: CURRENCY_API_UNAVAILABLE */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    TransfersController_create: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                spaceId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CreateTransferDto"];
            };
        };
        responses: {
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ExpenseResponseDto"];
                };
            };
            /** @description Codes: VALIDATION_ERROR, INVALID_OCCURRED_AT, TRANSFER_SAME_WALLET, TRANSFER_AMOUNT_MISMATCH */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: HTTP_ERROR */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: FORBIDDEN_NOT_MEMBER */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: WALLET_NOT_FOUND */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: WALLET_ARCHIVED */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: CURRENCY_API_UNAVAILABLE */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    TransfersController_remove: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                spaceId: string;
                transferId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Codes: HTTP_ERROR */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: FORBIDDEN_NOT_MEMBER */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: TRANSFER_NOT_FOUND */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    TransfersController_update: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                spaceId: string;
                transferId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UpdateTransferDto"];
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ExpenseResponseDto"];
                };
            };
            /** @description Codes: VALIDATION_ERROR, INVALID_OCCURRED_AT, TRANSFER_SAME_WALLET, TRANSFER_AMOUNT_MISMATCH */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: HTTP_ERROR */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: FORBIDDEN_NOT_MEMBER */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: TRANSFER_NOT_FOUND, WALLET_NOT_FOUND */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: WALLET_ARCHIVED */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: CURRENCY_API_UNAVAILABLE */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    RecurringController_list: {
        parameters: {
            query?: {
                includeInactive?: boolean;
            };
            header?: never;
            path: {
                spaceId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RecurringTransactionResponseDto"][];
                };
            };
            /** @description Codes: VALIDATION_ERROR */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: HTTP_ERROR */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: FORBIDDEN_NOT_MEMBER */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    RecurringController_create: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                spaceId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CreateRecurringTransactionDto"];
            };
        };
        responses: {
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RecurringTransactionResponseDto"];
                };
            };
            /** @description Codes: VALIDATION_ERROR, INVALID_RECURRING_DATE_RANGE */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: HTTP_ERROR */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: FORBIDDEN_NOT_MEMBER */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: WALLET_NOT_FOUND, CATEGORY_NOT_FOUND */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: WALLET_ARCHIVED, CATEGORY_ARCHIVED */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    RecurringController_get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                spaceId: string;
                recurringId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RecurringTransactionResponseDto"];
                };
            };
            /** @description Codes: HTTP_ERROR */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: FORBIDDEN_NOT_MEMBER */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: RECURRING_NOT_FOUND */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    RecurringController_remove: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                spaceId: string;
                recurringId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Codes: HTTP_ERROR */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: FORBIDDEN_NOT_MEMBER */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: RECURRING_NOT_FOUND */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    RecurringController_update: {
        parameters: {
            query?: {
                /** @description IANA time zone in which `nextPaymentDate` is checked against today (the browser's zone). Defaults to Europe/Kyiv. */
                tz?: string;
            };
            header?: never;
            path: {
                spaceId: string;
                recurringId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UpdateRecurringTransactionDto"];
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RecurringTransactionResponseDto"];
                };
            };
            /** @description Codes: VALIDATION_ERROR, INVALID_RECURRING_DATE_RANGE, NEXT_PAYMENT_DATE_IN_PAST */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: HTTP_ERROR */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: FORBIDDEN_NOT_MEMBER */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: RECURRING_NOT_FOUND, WALLET_NOT_FOUND, CATEGORY_NOT_FOUND */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: WALLET_ARCHIVED, CATEGORY_ARCHIVED */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    RecurringController_pause: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                spaceId: string;
                recurringId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RecurringTransactionResponseDto"];
                };
            };
            /** @description Codes: HTTP_ERROR */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: FORBIDDEN_NOT_MEMBER */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: RECURRING_NOT_FOUND */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    RecurringController_resume: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                spaceId: string;
                recurringId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RecurringTransactionResponseDto"];
                };
            };
            /** @description Codes: HTTP_ERROR */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: FORBIDDEN_NOT_MEMBER */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: RECURRING_NOT_FOUND */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    AnalyticsController_getAnalytics: {
        parameters: {
            query: {
                /** @description IANA time zone for day boundaries of from/to (the browser's zone). Defaults to Europe/Kyiv. */
                tz?: string;
                from: string;
                to: string;
                walletIds?: string[];
            };
            header?: never;
            path: {
                spaceId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AnalyticsResponseDto"];
                };
            };
            /** @description Codes: VALIDATION_ERROR, INVALID_PERIOD */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: HTTP_ERROR */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: FORBIDDEN_NOT_MEMBER */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: CURRENCY_API_UNAVAILABLE */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    AnalyticsController_exportExpensesCsv: {
        parameters: {
            query: {
                /** @description IANA time zone for day boundaries of from/to (the browser's zone). Defaults to Europe/Kyiv. */
                tz?: string;
                from: string;
                to: string;
            };
            header?: never;
            path: {
                spaceId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description UTF-8 CSV with BOM */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "text/csv": string;
                };
            };
            /** @description Codes: VALIDATION_ERROR, INVALID_PERIOD */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "text/csv": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: HTTP_ERROR */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: FORBIDDEN_NOT_MEMBER */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    HealthController_check: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HealthResponseDto"];
                };
            };
            /** @description Codes: HTTP_ERROR */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    AiController_listProviders: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AiProviderStatusDto"][];
                };
            };
            /** @description Codes: HTTP_ERROR */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    AiController_setKey: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                provider: components["schemas"]["AiKeyProvider"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SetAiProviderKeyDto"];
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AiProviderStatusDto"];
                };
            };
            /** @description Codes: VALIDATION_ERROR */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: HTTP_ERROR */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    AiController_deleteKey: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                provider: components["schemas"]["AiKeyProvider"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Codes: VALIDATION_ERROR */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: HTTP_ERROR */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: AI_PROVIDER_KEY_NOT_FOUND */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    AiController_updateProvider: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                provider: components["schemas"]["AiKeyProvider"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UpdateAiProviderDto"];
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AiProviderStatusDto"];
                };
            };
            /** @description Codes: VALIDATION_ERROR */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: HTTP_ERROR */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: AI_PROVIDER_KEY_NOT_FOUND */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    AiController_test: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AiTestRequestDto"];
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AiCompletionResponseDto"];
                };
            };
            /** @description Codes: VALIDATION_ERROR, AI_PROVIDER_NOT_CONFIGURED, AI_INVALID_API_KEY, AI_MODEL_NOT_FOUND */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: HTTP_ERROR */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: AI_RATE_LIMITED */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: AI_PROVIDER_ERROR */
            502: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    AiInsightsController_insights: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                spaceId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AiInsightsRequestDto"];
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AiCompletionResponseDto"];
                };
            };
            /** @description Codes: VALIDATION_ERROR, INVALID_PERIOD, AI_PROVIDER_NOT_CONFIGURED, AI_INVALID_API_KEY, AI_MODEL_NOT_FOUND */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: HTTP_ERROR */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: FORBIDDEN_NOT_MEMBER */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: AI_RATE_LIMITED */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: AI_PROVIDER_ERROR */
            502: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: CURRENCY_API_UNAVAILABLE */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    AiAdvisorController_list: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                spaceId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AiConversationDto"][];
                };
            };
            /** @description Codes: HTTP_ERROR */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: FORBIDDEN_NOT_MEMBER */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    AiAdvisorController_start: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                spaceId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AiInsightsRequestDto"];
            };
        };
        responses: {
            /** @description Server-sent events, see the description */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "text/event-stream": string;
                };
            };
            /** @description Codes: VALIDATION_ERROR, INVALID_PERIOD, AI_PROVIDER_NOT_CONFIGURED */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "text/event-stream": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: HTTP_ERROR */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: FORBIDDEN_NOT_MEMBER */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: CURRENCY_API_UNAVAILABLE */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "text/event-stream": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    AiAdvisorController_get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                spaceId: string;
                conversationId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AiConversationDetailDto"];
                };
            };
            /** @description Codes: HTTP_ERROR */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: FORBIDDEN_NOT_MEMBER */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: AI_CONVERSATION_NOT_FOUND */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    AiAdvisorController_remove: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                spaceId: string;
                conversationId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Codes: HTTP_ERROR */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: FORBIDDEN_NOT_MEMBER */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: AI_CONVERSATION_NOT_FOUND */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    AiAdvisorController_ask: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                spaceId: string;
                conversationId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AiAskRequestDto"];
            };
        };
        responses: {
            /** @description Server-sent events, see the description */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "text/event-stream": string;
                };
            };
            /** @description Codes: VALIDATION_ERROR, INVALID_PERIOD, AI_PROVIDER_NOT_CONFIGURED */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "text/event-stream": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: HTTP_ERROR */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: FORBIDDEN_NOT_MEMBER */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: AI_CONVERSATION_NOT_FOUND */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "text/event-stream": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: CURRENCY_API_UNAVAILABLE */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "text/event-stream": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    AiAdvisorController_apply: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                spaceId: string;
                conversationId: string;
                actionId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AiActionDto"];
                };
            };
            /** @description Codes: HTTP_ERROR */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: FORBIDDEN_NOT_MEMBER */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: AI_ACTION_NOT_FOUND, CATEGORY_NOT_FOUND */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: AI_ACTION_ALREADY_APPLIED, CATEGORY_NAME_TAKEN */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    AiAssistantController_list: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                spaceId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AiAssistantConversationDto"][];
                };
            };
            /** @description Codes: HTTP_ERROR */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: FORBIDDEN_NOT_MEMBER */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    AiAssistantController_start: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                spaceId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AiAssistantMessageFormDto"];
                "multipart/form-data": components["schemas"]["AiAssistantMessageFormDto"];
            };
        };
        responses: {
            /** @description Server-sent events, see the description */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "text/event-stream": string;
                };
            };
            /** @description Codes: VALIDATION_ERROR, AI_PROVIDER_NOT_CONFIGURED, AI_PROVIDER_KEY_NOT_FOUND, AI_PROVIDER_TOOLS_UNSUPPORTED, AI_IMAGE_UNSUPPORTED */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "text/event-stream": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: HTTP_ERROR */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: FORBIDDEN_NOT_MEMBER */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: HTTP_ERROR */
            413: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "text/event-stream": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    AiAssistantController_get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                spaceId: string;
                conversationId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AiAssistantConversationDetailDto"];
                };
            };
            /** @description Codes: HTTP_ERROR */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: FORBIDDEN_NOT_MEMBER */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: AI_CONVERSATION_NOT_FOUND */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    AiAssistantController_remove: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                spaceId: string;
                conversationId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Codes: HTTP_ERROR */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: FORBIDDEN_NOT_MEMBER */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: AI_CONVERSATION_NOT_FOUND */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    AiAssistantController_ask: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                spaceId: string;
                conversationId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AiAssistantMessageFormDto"];
                "multipart/form-data": components["schemas"]["AiAssistantMessageFormDto"];
            };
        };
        responses: {
            /** @description Server-sent events, see the description */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "text/event-stream": string;
                };
            };
            /** @description Codes: VALIDATION_ERROR, AI_PROVIDER_NOT_CONFIGURED, AI_PROVIDER_KEY_NOT_FOUND, AI_PROVIDER_TOOLS_UNSUPPORTED, AI_IMAGE_UNSUPPORTED */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "text/event-stream": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: HTTP_ERROR */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: FORBIDDEN_NOT_MEMBER */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: AI_CONVERSATION_NOT_FOUND */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "text/event-stream": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: HTTP_ERROR */
            413: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "text/event-stream": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    AiAssistantController_apply: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                spaceId: string;
                conversationId: string;
                actionId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AiAssistantActionDto"];
                };
            };
            /** @description Codes: VALIDATION_ERROR */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: HTTP_ERROR */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: FORBIDDEN_NOT_MEMBER */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: AI_CONVERSATION_NOT_FOUND, AI_ACTION_NOT_FOUND, WALLET_NOT_FOUND, CATEGORY_NOT_FOUND */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: AI_ACTION_ALREADY_APPLIED, WALLET_ARCHIVED, CATEGORY_ARCHIVED */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: CURRENCY_API_UNAVAILABLE */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    OAuthConsentController_getRequest: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                requestId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OAuthAuthorizationRequestDto"];
                };
            };
            /** @description Codes: HTTP_ERROR */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: OAUTH_REQUEST_NOT_FOUND */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    OAuthConsentController_approve: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                requestId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["OAuthApproveRequestDto"];
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OAuthRedirectDto"];
                };
            };
            /** @description Codes: VALIDATION_ERROR */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: HTTP_ERROR */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: FORBIDDEN_NOT_MEMBER */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: OAUTH_REQUEST_NOT_FOUND */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    OAuthConsentController_deny: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                requestId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OAuthRedirectDto"];
                };
            };
            /** @description Codes: HTTP_ERROR */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: OAUTH_REQUEST_NOT_FOUND */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    OAuthConsentController_listGrants: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OAuthGrantDto"][];
                };
            };
            /** @description Codes: HTTP_ERROR */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
    OAuthConsentController_deleteGrant: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                grantId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Codes: HTTP_ERROR */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
            /** @description Codes: OAUTH_GRANT_NOT_FOUND */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponseDto"];
                };
            };
        };
    };
}
