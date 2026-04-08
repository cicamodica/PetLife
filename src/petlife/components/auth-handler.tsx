import { UserContext } from "@/contexts/userContext"
import { useRouter } from "expo-router"
import { useContext, useEffect, useState } from "react"
import { View, Text } from "react-native"

interface AuthHandler {
  children: React.ReactNode
}

interface User {
    email: string
    name: string
    password: string
    isLoggedIn: boolean
    perfil: "tutor" | "veterinario"
}

const AuthHandler = ({ children }: AuthHandler) => {
  const router = useRouter()
  const [ loading, setLoading ] = useState<boolean>(true)
  const { setUser } = useContext(UserContext)
 

  useEffect(()=> {
    fetch("http://10.0.2.2:3000/users")
    .then(res => res.json())
    .then(data => {
      const loggedUser = data.find((user: User) => user.isLoggedIn === true)
      if(loggedUser) {
          setUser(loggedUser)
         const homeUrl = loggedUser.perfil === "tutor" ? "/tutor" : "/vet"
        router.navigate(homeUrl)
      } else {
        router.navigate('/')
      }
    })
    .catch(error => console.log(error)).finally(() => {
      setLoading(false)
    })
  }, [])

  if (loading) return (
  <View><Text>Carregando...</Text></View> 
  )

  return children
}

export default AuthHandler