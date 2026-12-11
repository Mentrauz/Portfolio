"use client"

import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { SectionContainer, SectionHeader } from "@/components/ui/section-container"
import { AspectRatio } from "@/components/ui/aspect-ratio"

interface ReadingItem {
  id: string
  title: string
  author: string
  coverImage: string
}

const readingList: ReadingItem[] = [
  {
    id: "1",
    title: "Journey to the West",
    author: "Wu Cheng'en",
    coverImage: "https://press.uchicago.edu/dam/ucp/books/jacket/978/02/26/97/9780226971322.jpg"
  },
  {
    id: "2",
    title: "Steal Like an Artist",
    author: "Austin Kleon",
    coverImage: "https://m.media-amazon.com/images/I/618iLg6I3zL.jpg"
  },
  {
    id: "3",
    title: "The Alchemist",
    author: "Paulo Coelho",
    coverImage: "https://m.media-amazon.com/images/I/81FPzmB5fgL.jpg"
  },
  {
    id: "4",
    title: "Ikigai",
    author: "Hector Garcia and Francesc Miralles",
    coverImage: "https://m.media-amazon.com/images/I/81l3rZK4lnL.jpg"
  },
  {
    id: "5",
    title: "Dieter Rams",
    author: "Klaus Klemp",
    coverImage: "https://m.media-amazon.com/images/I/71mvTROy+CL._AC_UF1000,1000_QL80_.jpg"
  },
  {
    id: "6",
    title: "The Design of Everyday Things",
    author: "Don Norman",
    coverImage: "https://m.media-amazon.com/images/I/71sF8kuMW3L._AC_UF1000,1000_QL80_.jpg"
  },
  {
    id: "7",
    title: "Penguin Highway",
    author: "Tomihiko Morimi",
    coverImage: "https://m.media-amazon.com/images/I/715fozvgYRL._AC_UF1000,1000_QL80_.jpg"
  },
  {
    id: "8",
    title: "The Brand Gap",
    author: "Marty Neumeier",
    coverImage: "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcTu6T5VSve2eQ3YkxFj-wefbU90rOWNReR3fmap4im_mRKCpmzs"
  },
  {
    id: "9",
    title: "Art of War",
    author: "Sun Tzu",
    coverImage: "https://d28hgpri8am2if.cloudfront.net/book_images/onix/cvr9781626860605/the-art-of-war-9781626860605_hr.jpg"
  }
]

export default function ReadingListPage() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-background pt-16 text-foreground">
      <SectionContainer id="reading-list" className="py-10 sm:py-14 md:py-20">
        <SectionHeader title="Reading list" />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {readingList.map((book, index) => (
            <Card key={book.id} className="mx-auto w-full max-w-sm overflow-hidden sm:max-w-none">
              <div className="p-3 pb-0 sm:p-4 sm:pb-0">
                <AspectRatio ratio={3 / 4} className="overflow-hidden rounded-lg bg-muted">
                  <Image
                    src={book.coverImage}
                    alt={`${book.title} cover`}
                    fill
                    loading={index < 3 ? "eager" : "lazy"}
                    sizes="(max-width: 640px) 22rem, (max-width: 1024px) 50vw, 33vw"
                    className="h-full w-full rounded-lg object-contain"
                    onError={(event) => { event.currentTarget.hidden = true }}
                  />
                </AspectRatio>
              </div>
              <CardContent className="px-4 pb-5 pt-4 sm:px-6 sm:pb-6 sm:pt-5">
                <div className="space-y-2">
                  <h3 className="break-words text-base font-medium leading-snug sm:text-lg md:text-xl">
                    {book.title}
                  </h3>
                  <p className="break-words text-sm text-muted-foreground md:text-base">by {book.author}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Footer Note */}
        <div className="mt-12">
          <p className="max-w-2xl text-sm leading-relaxed text-secondary-text">
            This collection represents books that have shaped my perspective on design, technology, and creativity.
            Each title offers unique insights that continue to influence my work and thinking.
          </p>
        </div>
      </SectionContainer>
    </div>
  )
}