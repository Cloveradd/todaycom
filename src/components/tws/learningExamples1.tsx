import { Button } from "@/components/ui/button"

const CardCode = () => {
    
    return (
        <div className="w-2xs bg-black text-amber-50 rounded flex-col p-4">
            <div className="text-gray-400">
                # Using npm
            </div>
            <div>
                npm install autoprefixer
            </div>


            <div className="text-gray-400 mt-8">
                # Using Yarn
            </div>
            <div>
                yarn add autoprefixer
            </div>

            <Button className="mt-4">Click me</Button>

        </div>
    )
}


export default CardCode