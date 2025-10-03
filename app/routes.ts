import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("company", "routes/layout.tsx", [
    route("books", "routes/books/route.tsx"),
    route("publishers", "routes/publishers/route.tsx"),
  ]),
] satisfies RouteConfig;
