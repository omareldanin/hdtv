// App features configuration
export interface AppFeatures {
  auth: {
    socialSignIn: {
      enabled: boolean;
      google: boolean;
      facebook: boolean;
      phone: boolean;
    };
  };
}

export const appFeatures: AppFeatures = {
  auth: {
    socialSignIn: {
      enabled: false,
      google: false,
      facebook: false,
      phone: false,
    },
  },
};

// Helper functions
export const isSocialSignInEnabled = () => appFeatures.auth.socialSignIn.enabled;
export const isGoogleSignInEnabled = () => appFeatures.auth.socialSignIn.enabled && appFeatures.auth.socialSignIn.google;
export const isFacebookSignInEnabled = () => appFeatures.auth.socialSignIn.enabled && appFeatures.auth.socialSignIn.facebook;
export const isPhoneSignInEnabled = () => appFeatures.auth.socialSignIn.enabled && appFeatures.auth.socialSignIn.phone;