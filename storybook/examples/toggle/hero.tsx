import { TogglePanel, Toggle } from '@kit/toggle';
import { HeartFilledIcon, HeartOutlineIcon } from '@kit/icons';

export default function ExampleToggle() {
  return (
    <TogglePanel>
      <Toggle
        aria-label="Favorite"
        render={(props, state) => {
          if (state.pressed) {
            return (
              <button type="button" {...props}>
                <HeartFilledIcon />
              </button>
            );
          }

          return (
            <button type="button" {...props}>
              <HeartOutlineIcon />
            </button>
          );
        }}
      />
    </TogglePanel>
  );
}
