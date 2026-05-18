import { Link } from 'expo-router';
import { Button } from "./ui/button";
  
export default function NewVaccineButton({ petId }: { petId: string }) {
    return (
        <Link href={`/shared/pets/${petId}/vaccines/add-vaccines`} asChild>
               <Button 
                title="+ Nova Vacina"
                size="sm"
                variant="outline"
                fullWidth={false}
                textStyle={{ color: '#ff6900' }}
            />
        </Link>
    )
}


  
