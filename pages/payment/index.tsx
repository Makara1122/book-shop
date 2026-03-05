
import { columns, Payment } from "@/pages/payment/colums"
import { DataTable } from "@/pages/payment/data-table"
import { GetServerSideProps } from "next"

type Props = {
  data: Payment[]
}

async function getData(): Promise<Payment[]> {
  // Fetch data from your API here.
  return [
    {
      id: "728ed52f",
      amount: 100,
      status: "pending",
      email: "m@example.com",
    },
    // ...
  ]
}

export const getServerSideProps: GetServerSideProps<Props> = async () => {
  const data = await getData()
  return {
    props: {
      data,
    },
  }
}

export default function PaymentTable({ data }: Props) {
  return (
    <div className="container mx-auto py-10">
      <DataTable columns={columns} data={data} />
    </div>
  )
}