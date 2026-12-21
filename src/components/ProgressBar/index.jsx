import { Track, Fill } from "./styles";

export const ProgressBar = ({ done, total }) => {
  const percent = total === 0 ? 0 : (done / total) * 100;

  return (
    <Track role="progressbar" aria-valuenow={Math.round(percent)}>
      <Fill $percent={percent} />
    </Track>
  );
};
