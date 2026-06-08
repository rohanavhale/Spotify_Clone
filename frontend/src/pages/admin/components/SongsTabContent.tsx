
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
// import { Music } from "lucide-react"
// import SongsTable from "./SongsTable"
// import AddSongDialog from "./AddSongDialog"
// import { Input } from "@/components/ui/input"


// function SongsTabContent() {
//   return (
//     <>
//       <Card>
//         <CardHeader>
//           <div className='flex items-center justify-between'>
//             <div>
//               <CardTitle className='flex items-center gap-2'>
//                 <Music className='size-5 text-emerald-500' />
//                 Songs Library
//               </CardTitle>
//               <CardDescription>Manage your music tracks</CardDescription>
//             </div>
//             <Input />
//             <AddSongDialog/>
//           </div>
//         </CardHeader>

//         <CardContent>
//           <SongsTable />
//         </CardContent>
//       </Card>
//     </>
//   )
// }

// export default SongsTabContent

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Music } from "lucide-react"
import SongsTable from "./SongsTable"
import AddSongDialog from "./AddSongDialog"
import { Input } from "@/components/ui/input"

function SongsTabContent() {
  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            {/* Left Section: Title & Description */}
            <div>
              <CardTitle className="flex items-center gap-2">
                <Music className="size-5 text-emerald-500" />
                Songs Library
              </CardTitle>
              <CardDescription>Manage your music tracks</CardDescription>
            </div>

            {/* Right Section: Search & Add Song */}
            <div className="flex items-center gap-2 w-full md:w-auto">
              <Input
                placeholder="Search songs..."
                className="w-full md:w-64"
              />
              <AddSongDialog />
            </div>
          </div>
        </CardHeader>

        <CardContent>
          <SongsTable />
        </CardContent>
      </Card>
    </>
  )
}

export default SongsTabContent
