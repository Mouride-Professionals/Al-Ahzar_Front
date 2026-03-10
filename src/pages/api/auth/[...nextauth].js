import NextAuth from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import { keycloakProvider, strapiProvider } from 'src/lib//authProviders';

const LOGIN_ROUTE = '/user/auth';
const LEGACY_LOGIN_ROUTE = '/auth/login';

export const authOptions = {
  // Configure one or more authentication providers
  providers: [
    CredentialsProvider(keycloakProvider),
    CredentialsProvider(strapiProvider),
  ],
  pages: {
    signIn: LOGIN_ROUTE,
  },
  callbacks: {
    async redirect({ url, baseUrl }) {
      // NEXTAUTH_URL is sometimes set to /api/auth in local envs.
      const appBaseUrl = baseUrl.replace(/\/api\/auth\/?$/, '');

      if (url.startsWith('/')) {
        const nextPath = url === LEGACY_LOGIN_ROUTE ? LOGIN_ROUTE : url;
        return `${appBaseUrl}${nextPath}`;
      }

      try {
        const target = new URL(url);
        const appOrigin = new URL(appBaseUrl).origin;

        if (target.origin === appOrigin) {
          if (target.pathname === LEGACY_LOGIN_ROUTE) {
            target.pathname = LOGIN_ROUTE;
          }
          return target.toString();
        }
      } catch (_error) {
        // Fall back to login route for invalid callback URLs.
      }

      return `${appBaseUrl}${LOGIN_ROUTE}`;
    },
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.username = user.username;
        token.firstName = user.firstName;
        token.lastName = user.lastName;
        token.email = user.email;
        token.accessToken = user.token;
        token.schoolYear = user.schoolYear || null; // Store schoolYear in token

      }
      return token;
    },
    async session({ session, token }) {
      // add user to session
      session.user = {
        id: token.id,
        username: token.username,
        firstName: token.firstName,
        lastName: token.lastName,
        email: token.email,
        accessToken: token.accessToken,
      };
      session.schoolYear = token.schoolYear || null; // Attach schoolYear to session

      return session;
    },

  },
};

export default NextAuth(authOptions);
