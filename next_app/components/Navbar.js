import Link from "next/link";

const Navbar = () => (
  <div>
    <Link href="/ok">
      <a>OK</a>
    </Link>
    | |
    <Link href="/test1/test">
      <a>test1</a>
    </Link>
    | |
    <Link href="/test">
      <a>test</a>
    </Link>
    | |
    <Link href="/test1">
      <a>test1 index</a>
    </Link>
    | |
    <Link href="/landing" as="/">
      <a>DELLA</a>
    </Link>
    | |
  </div>
);

export default Navbar;
