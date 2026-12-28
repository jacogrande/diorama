import { Slider } from '@kit/slider';

export default function StepsSlider() {
  return (
    <Slider.LabeledRoot defaultValue={400} min={100} max={900} step={100} largeStep={200}>
      <Slider.Label>Font weight</Slider.Label>
      <Slider.Value />
      <Slider.LabeledControl>
        <Slider.Track>
          <Slider.Indicator />
          <Slider.Thumb />
        </Slider.Track>
      </Slider.LabeledControl>
    </Slider.LabeledRoot>
  );
}
