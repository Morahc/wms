"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useFieldArray, useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  Form,
  FormArrayMessage,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  CreateTransferShipmentInput,
  createTransferShipmentInputSchema,
} from "@/features/shipments/api/create-shipment";
import { Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { Textarea } from "@/components/ui/textarea";
import { locations } from "@/features/location/data";
import { useReceipt } from "@/components/receipt/receipt-provider";

type TransferShipmentProps = { initialData?: CreateTransferShipmentInput };

export default function TransferShipment(props: TransferShipmentProps) {
  const router = useRouter();
  const acknowledge = useReceipt();

  const form = useForm<CreateTransferShipmentInput>({
    resolver: zodResolver(createTransferShipmentInputSchema),
    defaultValues: props.initialData ?? {
      type: "transfer",
      destinationLocation: "",
      estimatedDeliveryDate: "",
      estimatedShipDate: "",
      internalNotes: "",
      notes: "",
      originLocation: "",
      priority: "",
      items: [{ sku: "", quantity: 0, name: "" }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "items",
  });

  function onSubmit(payload: CreateTransferShipmentInput) {
    const code = (id: string) => locations.find((location) => location.id === id)?.code ?? id;
    acknowledge(
      {
        title: "Transfer created",
        subject: `${code(payload.originLocation)} → ${code(payload.destinationLocation)}`,
        details: [{ label: "Ships", value: payload.estimatedShipDate }, { label: "Items", value: String(payload.items.reduce((total, item) => total + item.quantity, 0)) }],
      },
      { redirectTo: "/shipments" }
    );
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3 md:space-y-6 w-full">
        <Card>
          <CardHeader>
            <h4 className="font-medium">Transfer Information</h4>
          </CardHeader>
          <CardContent className="grid md:grid-cols-2 gap-3 md:gap-6">
            <FormField
              control={form.control}
              name="originLocation"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Origin Location</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select origin location" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {locations.map((location) => (
                        <SelectItem key={location.id} value={location.id}>
                          {location.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="destinationLocation"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Destination Location</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select destination location" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {locations.map((location) => (
                        <SelectItem key={location.id} value={location.id}>
                          {location.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="estimatedShipDate"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Estimated Ship Date</FormLabel>
                  <FormControl>
                    <Input type="date" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="estimatedDeliveryDate"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Estimated Delivery Date</FormLabel>
                  <FormControl>
                    <Input type="date" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="priority"
              render={({ field }) => (
                <FormItem className="col-span-full">
                  <FormLabel>Priority</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select priority" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="low">Low</SelectItem>
                      <SelectItem value="normal">Normal</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="urgent">Urgent</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="notes"
              render={({ field }) => (
                <FormItem className="col-span-full">
                  <FormLabel>Notes</FormLabel>
                  <FormControl>
                    <Textarea {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex items-center justify-between">
            <div>
              <h4 className="font-medium">Items</h4>
            </div>
            <Button
              type="button"
              variant="link"
              size="sm"
              onClick={() => append({ sku: "", quantity: 0, name: "" })}
            >
              + Add item
            </Button>
          </CardHeader>
          <CardContent className="grid gap-6">
            {fields.map((field, index) => (
              <div key={index} className="flex items-start lg:items-center gap-4">
                <div key={field.id} className="grid md:grid-cols-3 gap-4 items-end w-full">
                  <FormField
                    control={form.control}
                    name={`items.${index}.sku`}
                    render={({ field }) => (
                      <FormItem className="grow">
                        <FormLabel>SKU</FormLabel>
                        <FormControl>
                          <Input {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name={`items.${index}.name`}
                    render={({ field }) => (
                      <FormItem className="grow">
                        <FormLabel>Name</FormLabel>
                        <FormControl>
                          <Input {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name={`items.${index}.quantity`}
                    render={({ field }) => (
                      <FormItem className="grow">
                        <FormLabel>Quantity</FormLabel>
                        <FormControl>
                          <Input {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                {fields.length > 1 && (
                  <Button
                    type="button"
                    className="mt-5"
                    variant="ghost"
                    size="icon"
                    onClick={() => remove(index)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                )}
              </div>
            ))}
            <FormArrayMessage name="items" />
          </CardContent>
        </Card>

        <div className="flex justify-end gap-4">
          <Button type="button" variant="outline" onClick={() => router.back()}>
            Cancel
          </Button>
          <Button type="submit">Create Shipment</Button>
        </div>
      </form>
    </Form>
  );
}
