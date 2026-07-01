import { LimeDot } from "@/components/ui/LimeDot";
import { Reveal } from "@/components/ui/Reveal";

type Food = {
  img: string;
  tag: string;
  name: React.ReactNode;
  desc: string;
  kcal: string;
  protein: string;
  carbs: string;
};

const foods: Food[] = [
  {
    img: "f1",
    tag: "GHANA · STAPLE",
    name: (
      <>
        Jollof Rice
        <br />
        with Chicken
      </>
    ),
    desc: "One full plate · grilled chicken thigh · standard portion",
    kcal: "680",
    protein: "38",
    carbs: "82",
  },
  {
    img: "f2",
    tag: "GHANA · STAPLE",
    name: (
      <>
        Waakye
        <br />
        with Egg
      </>
    ),
    desc: "Rice and beans · gari · boiled egg · shito on the side",
    kcal: "720",
    protein: "26",
    carbs: "98",
  },
  {
    img: "f3",
    tag: "GHANA · STAPLE",
    name: (
      <>
        Fufu &amp;
        <br />
        Light Soup
      </>
    ),
    desc: "Two balls of fufu · light soup · piece of goat · serious meal",
    kcal: "810",
    protein: "42",
    carbs: "94",
  },
  {
    img: "f4",
    tag: "GHANA · STAPLE",
    name: (
      <>
        Banku
        <br />
        &amp; Tilapia
      </>
    ),
    desc: "Two balls of banku · whole grilled tilapia · pepper sauce",
    kcal: "640",
    protein: "48",
    carbs: "72",
  },
  {
    img: "f5",
    tag: "GHANA · SNACK",
    name: <>Kelewele</>,
    desc: "Medium bowl · spiced fried plantain · evening snack",
    kcal: "340",
    protein: "3",
    carbs: "62",
  },
  {
    img: "f6",
    tag: "GHANA · STAPLE",
    name: (
      <>
        Kenkey
        <br />
        &amp; Shito
      </>
    ),
    desc: "Two balls of Ga kenkey · pepper sauce · fried fish",
    kcal: "580",
    protein: "28",
    carbs: "88",
  },
];

export function Nutrition() {
  return (
    <section className="section nutrition" id="nutrition" aria-label="Nutrition">
      <div className="container">
        <Reveal className="nutrition-head">
          <div className="eyebrow">05 / Nutrition</div>
          <h2 className="display display-xl">
            Jollof has
            <br />
            macros too
            <LimeDot />
          </h2>
          <p>
            Most fitness apps think the world eats chicken and rice. FORGE knows
            jollof, waakye, fufu, kenkey, kelewele. Built from the ground up, not
            translated.
          </p>
        </Reveal>

        <div className="food-grid">
          {foods.map((f) => (
            <Reveal className="food-card" key={f.img}>
              <div className={`food-img ${f.img}`}>
                <div className="food-tag">{f.tag}</div>
                <div className="food-img-name">{f.name}</div>
              </div>
              <div className="food-body">
                <div className="food-desc">{f.desc}</div>
                <div className="food-macros">
                  <div className="food-macro">
                    <div className="food-macro-lbl">KCAL</div>
                    <div className="food-macro-val">{f.kcal}</div>
                  </div>
                  <div className="food-macro">
                    <div className="food-macro-lbl">PROTEIN</div>
                    <div className="food-macro-val">
                      {f.protein}
                      <span>g</span>
                    </div>
                  </div>
                  <div className="food-macro">
                    <div className="food-macro-lbl">CARBS</div>
                    <div className="food-macro-val">
                      {f.carbs}
                      <span>g</span>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
