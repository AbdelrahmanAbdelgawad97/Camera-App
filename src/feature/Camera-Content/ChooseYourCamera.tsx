import cameras from "../data/cameraData.json";
import ProductCard from "#components/shared/product-card/ProductCard";
import NextPlan from "#components/shared/next-plan/NextPlan";


export default function ChooseYourCamera() {
  return (
    <div>
      <div className="flex flex-wrap gap-4">
        {cameras.map((camera) => (
          <ProductCard
            id={camera.id}
            key={camera.id}
            name={camera.name}
            description={camera.description}
            image={camera.image}
            price={camera.price}
            priceBeforediscount={camera.priceBeforediscount}
            variants={camera.variants}
            save={camera.Save}
          />
        ))}
      </div>

      <NextPlan />
    </div>
  )
}
