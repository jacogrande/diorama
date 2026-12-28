import { Slider } from '@kit/slider';

export default function RangeSlider() {
  return (
    <Slider.Root defaultValue={[25, 45]}>
      <Slider.Control>
        <Slider.Track>
          <Slider.Indicator />
          <Slider.Thumb index={0} aria-label="Minimum value" />
          <Slider.Thumb index={1} aria-label="Maximum value" />
        </Slider.Track>
      </Slider.Control>
    </Slider.Root>
  );
}
