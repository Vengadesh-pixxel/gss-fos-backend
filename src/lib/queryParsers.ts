import { createParser } from "nuqs";

export const parseAsOption = createParser({
  parse(queryValue) {
    return queryValue.split(",");
  },
  serialize(value) {
    return value.join(",");
  },
});
