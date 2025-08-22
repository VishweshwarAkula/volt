import { Link } from 'react-router-dom';

export default function FixedBrandLogo() {
  return (
    <Link to="/" className="fixed top-3 left-3 md:top-4 md:left-5 z-50">
      <img
        src="/volt_logo (1).jpg"
        alt="Volt logo"
        className="h-14 md:h-20 w-auto drop-shadow-md rounded-lg"
      />
    </Link>
  );
}
