import loaderMp4 from '../../assets/loader.mp4';

export default function Loader({ caption = 'Getting your wellness journey ready...' }) {
  return (
    <div className="flex flex-col items-center justify-center text-center">
      <video
        src={loaderMp4}
        autoPlay
        muted
        loop
        playsInline
        className="h-40 w-40 md:h-56 md:w-56 object-contain"
      />
      <p className="mt-4 text-sm font-semibold text-brand-navy">{caption}</p>
    </div>
  );
}
