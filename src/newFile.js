import { A } from "./arrays";

console.log("groupBy([{t:", a, "},{t:", b, "},{t:", a, "}], x=>x.t) =", A.groupBy([{ t: "a" }, { t: "b" }, { t: "a" }], x => x.t));
