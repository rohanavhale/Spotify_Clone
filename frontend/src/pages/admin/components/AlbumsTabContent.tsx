// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
// import { Library } from "lucide-react"
// import AlbumsTable from "./AlbumsTable"
// import AddAlbumDialog from "./AddAlbumDialog"
// import { Input } from "@/components/ui/input"


// function AlbumsTabContent() {
//   return (

//     <>
//       <Card className='bg-zinc-800/50 border-zinc-700/50'>
//         <CardHeader>
//           <div className='flex items-center justify-between'>
//             <div>
//               <CardTitle className='flex items-center gap-2'>
//                 <Library className='h-5 w-5 text-violet-500' />
//                 Albums Library
//               </CardTitle>
//               <CardDescription>Manage your album collection</CardDescription>
//             </div>
//             <Input/>
//             <AddAlbumDialog />
//           </div>
//         </CardHeader>

//         <CardContent>
//           <AlbumsTable />
//         </CardContent>
//       </Card>
//     </>
//   )
// }

// export default AlbumsTabContent


import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Library } from "lucide-react"
import AlbumsTable from "./AlbumsTable"
import AddAlbumDialog from "./AddAlbumDialog"
import { Input } from "@/components/ui/input"

function AlbumsTabContent() {
  return (
    <>
      <Card className="bg-zinc-800/50 border-zinc-700/50">
        <CardHeader>
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            {/* Left section: title and description */}
            <div>
              <CardTitle className="flex items-center gap-2">
                <Library className="h-5 w-5 text-violet-500" />
                Albums Library
              </CardTitle>
              <CardDescription>Manage your album collection</CardDescription>
            </div>

            {/* Right section: search input and add button */}
            <div className="flex items-center gap-2 w-full md:w-auto">
              <Input
                placeholder="Search albums..."
                className="w-full md:w-64"
              />
              <AddAlbumDialog />
            </div>
          </div>
        </CardHeader>

        <CardContent>
          <AlbumsTable />
        </CardContent>
      </Card>
    </>
  )
}

export default AlbumsTabContent
