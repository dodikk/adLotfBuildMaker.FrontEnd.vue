//
// copied from example article
// https://keycloakpro.com/guides/vue-sso-keycloak-oidc
//
import {
  UserManager,
  type User,
  type UserManagerSettings,
} from "oidc-client-ts";
import { ref, readonly, computed } from "vue";

// TODO: use .env or similar tools when deploying to azure
//       ok for local learning
// copied from aspire dashboard
//
const localDevKeyCloakHost = "https://localhost:8080";

//
// Note: realm name MUST be lowercase.
//       Otherwise keycloak rejects it.
//
const keycloakUrl = `${localDevKeyCloakHost}/realms/adlotfbuildmaker`;

const settings: UserManagerSettings = {
  authority: keycloakUrl,
  //
  // must me white-listed in "builder.Services.AddJwtBearer()"
  //
  client_id: "adlotfbuildmaker-vue-app",
  // client_id: "adlotfbuildmaker-api",
  //
  redirect_uri: window.location.origin + "/",
  post_logout_redirect_uri: window.location.origin + "/",
  scope: "openid email profile",
  automaticSilentRenew: true,
};

const userManager = new UserManager(settings);

const user = ref<User | null>(null);
const isLoading = ref(true);
const isAuthenticated = computed(() => !!user.value && !user.value.expired);

export async function initAuth(): Promise<void> {
  try {
    if (window.location.search.includes("code=")) {
      await userManager.signinRedirectCallback();
      // Remove the code from the URL so it isn't re-used on reload
      window.history.replaceState({}, "", "/");
    }
    user.value = await userManager.getUser();
  } finally {
    isLoading.value = false;
  }

  userManager.events.addUserLoaded((u) => {
    user.value = u;
  });
  userManager.events.addUserUnloaded(() => {
    user.value = null;
  });
}

export function useAuth() {
  return {
    user: readonly(user),
    isLoading: readonly(isLoading),
    isAuthenticated,
    signIn: () => userManager.signinRedirect(),
    signOut: () => userManager.signoutRedirect(),
    getAccessToken: (): string | null => user.value?.access_token ?? null,
  };
}
