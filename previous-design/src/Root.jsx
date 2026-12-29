import { Theme } from '@astryxdesign/core/theme';
import { tronicaTheme } from './tronica.js';
import App from './App.jsx';

export default function Root() {
  return (
    <Theme theme={tronicaTheme} mode="light">
      <App />
    </Theme>
  );
}
