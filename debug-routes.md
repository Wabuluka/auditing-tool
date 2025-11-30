# Debug Routes Test

Try these URLs in your browser:

1. **Root**: http://localhost:5174/
   - Should show Landing Page if not authenticated
   - Should redirect to /admin/dashboard if authenticated

2. **Auth Login**: http://localhost:5174/auth/login
   - Should show Login component
   - Should redirect to /admin/dashboard if already authenticated

3. **Auth Forgot Password**: http://localhost:5174/auth/forgot-password
   - Should show ForgotPassword component

4. **Auth Verify Email**: http://localhost:5174/auth/verify-email
   - Should show EmailVerification component

5. **Invalid Auth Route**: http://localhost:5174/auth/invalid
   - Should redirect to /auth/login

6. **Admin Route (when not authenticated)**: http://localhost:5174/admin/dashboard
   - Should redirect to /auth/login

## Common Issues to Check:

1. **Authentication State**: Check localStorage for 'token' key
2. **Browser Console**: Look for any JavaScript errors
3. **Network Tab**: Check for failed API calls
4. **React DevTools**: Check component tree and state

## Temporary Debug Steps:

1. Open browser DevTools (F12)
2. Go to Application tab > Local Storage
3. Clear all localStorage data
4. Refresh the page
5. Try navigating to /auth/login