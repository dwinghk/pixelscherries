import { z } from "zod";

// Zod can probe for / use JIT-compiled validators via the Function
// constructor. That probe is caught, but under a strict CSP it still emits a
// securitypolicyviolation event. Disable it before any schema is parsed.
z.config({ jitless: true });
