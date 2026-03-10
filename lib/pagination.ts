export function getPaginationParams(searchParams: URLSearchParams) {
  const pageParam = searchParams.get("page");
  const limitParam = searchParams.get("limit");

  const page = Number(pageParam);
  const limit = Number(limitParam);

  const safePage = Number.isInteger(page) && page > 0 ? page : 1;

  const safeLimit =
    Number.isInteger(limit) && limit > 0 && limit <= 50 ? limit : 10;

  const skip = (safePage - 1) * safeLimit;

  return {
    page: safePage,
    limit: safeLimit,
    skip,
  };
}
