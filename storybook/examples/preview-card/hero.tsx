import { PreviewCard } from '@kit/preview-card';

export default function ExamplePreviewCard() {
  return (
    <PreviewCard.Root>
      <PreviewCard.Paragraph>
        The principles of good{' '}
        <PreviewCard.Trigger href="https://en.wikipedia.org/wiki/Typography">
          typography
        </PreviewCard.Trigger>{' '}
        remain in the digital age.
      </PreviewCard.Paragraph>

      <PreviewCard.Portal>
        <PreviewCard.Positioner sideOffset={8}>
          <PreviewCard.Popup>
            <PreviewCard.Arrow />
            <PreviewCard.PopupContent>
              <PreviewCard.Image
                width="224"
                height="150"
                src="https://images.unsplash.com/photo-1619615391095-dfa29e1672ef?q=80&w=448&h=300"
                alt="Station Hofplein signage in Rotterdam, Netherlands"
              />
              <PreviewCard.Summary>
                <strong>Typography</strong> is the art and science of arranging type to make written
                language clear, visually appealing, and effective in communication.
              </PreviewCard.Summary>
            </PreviewCard.PopupContent>
          </PreviewCard.Popup>
        </PreviewCard.Positioner>
      </PreviewCard.Portal>
    </PreviewCard.Root>
  );
}
