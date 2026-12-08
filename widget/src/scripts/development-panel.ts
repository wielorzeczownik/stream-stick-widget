import '@styles/development-panel.scss';

import Tixyel from '@tixyel/streamelements';

import { COMMAND_PREFIX } from '@/constants';
import {
  setAngle,
  setCensorStyle,
  setCustomSkinUrl,
  setHoldDuration,
  setSkin,
  trigger,
} from '@/stick';
import type { CensorStyle, Config, Skin } from '@/types';

function emulateCommand(command: string): void {
  Tixyel.Local.emulate.twitch.message({
    name: 'testuser',
    userId: 'testuser',
    message: `${COMMAND_PREFIX}${command}`,
    badges: [],
  });
}

function emulateChannelPoints(rewardName: string): void {
  Tixyel.Local.emulate.send('onEventReceived', {
    provider: 'twitch',
    listener: 'event',
    event: {
      type: 'channelPointsRedemption',
      data: {
        amount: 1,
        quantity: 1,
        avatar: '',
        message: '',
        username: 'testuser',
        displayName: 'testuser',
        providerId: 'testuser',
        redemption: rewardName,
      },
    },
  } as unknown as Parameters<
    typeof Tixyel.Local.emulate.send<'onEventReceived'>
  >[1]);
}

function bindInput(
  id: string,
  initial: string,
  onChange: (value: string) => void
): void {
  const input = document.getElementById(id) as
    HTMLInputElement | HTMLSelectElement | null;
  if (!input) return;
  input.value = initial;
  input.addEventListener('input', () => onChange(input.value));
}

export function initDevelopmentPanel(config: Config): void {
  const angleValue = document.getElementById('development-angle-value');
  const showAngle = (value: string) => {
    if (angleValue) angleValue.textContent = `${value}°`;
  };
  showAngle(String(config.stickAngle));
  bindInput('development-angle', String(config.stickAngle), (value) => {
    showAngle(value);
    setAngle(Number(value));
  });
  bindInput('development-skin', config.stickSkin, (value) =>
    setSkin(value as Skin)
  );
  bindInput('development-custom-skin-url', config.customSkinUrl, (value) => {
    setCustomSkinUrl(value);
    if (config.stickSkin === 'custom') setSkin('custom');
  });
  bindInput('development-hold-duration', String(config.holdDuration), (value) =>
    setHoldDuration(Math.max(0, Number(value)))
  );
  bindInput('development-censor-style', config.censorStyle, (value) =>
    setCensorStyle(value as CensorStyle)
  );

  const buttons: Record<string, () => void> = {
    'development-trigger-direct': () => trigger(),
    'development-trigger-command': () => emulateCommand(config.commandName),
    'development-trigger-points': () => emulateChannelPoints(config.rewardName),
  };
  for (const [id, run] of Object.entries(buttons)) {
    document.getElementById(id)?.addEventListener('click', run);
  }
}
