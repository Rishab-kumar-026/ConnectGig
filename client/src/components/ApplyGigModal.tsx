import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { type Gig } from "../../../shared/schema";

const applyGigSchema = z.object({
  message: z.string().min(10, "Message must be at least 10 characters"),
  portfolioLink: z.string().url("Must be a valid URL").optional().or(z.literal("")),
  proposedPrice: z.number().min(1, "Price must be at least $1").optional()
});

type ApplyGigData = z.infer<typeof applyGigSchema>;

interface ApplyGigModalProps {
  gig: Gig | null;
  isOpen: boolean;
  onClose: () => void;
  creatorId: string;
}

export function ApplyGigModal({ gig, isOpen, onClose, creatorId }: ApplyGigModalProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<ApplyGigData>({
    resolver: zodResolver(applyGigSchema),
    defaultValues: {
      message: "",
      portfolioLink: "",
      proposedPrice: gig?.budget || 0
    }
  });

  const applyMutation = useMutation({
    mutationFn: async (data: ApplyGigData) => {
      return apiRequest("/api/gigs/apply", {
        method: "POST",
        body: JSON.stringify({
          gigId: gig?._id,
          creatorId,
          ...data
        })
      });
    },
    onSuccess: () => {
      toast({
        title: "Application submitted!",
        description: "Waiting for client response. You'll be notified once they review your application."
      });
      queryClient.invalidateQueries({ queryKey: ["/api/creator/gigs"] });
      form.reset();
      onClose();
    },
    onError: (error: any) => {
      toast({
        title: "Application failed",
        description: error.message || "Please try again",
        variant: "destructive"
      });
    }
  });

  const onSubmit = (data: ApplyGigData) => {
    applyMutation.mutate(data);
  };

  if (!gig) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Apply to Gig</DialogTitle>
          <DialogDescription>
            Apply for "{gig.title}" - Budget: ${gig.budget}
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Why are you perfect for this gig?</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Tell the client why you're the best fit for this project..."
                      {...field}
                      className="min-h-[100px] resize-none"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="portfolioLink"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Relevant Portfolio Link (Optional)</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="https://your-relevant-work.com"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="proposedPrice"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Your Proposed Price (Optional)</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      placeholder={`${gig.budget}`}
                      {...field}
                      onChange={(e) => field.onChange(e.target.value ? Number(e.target.value) : undefined)}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex justify-end space-x-2">
              <Button type="button" variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button 
                type="submit" 
                className="bg-electric-purple hover:bg-electric-purple/90 text-white"
                disabled={applyMutation.isPending}
              >
                {applyMutation.isPending ? "Applying..." : "Submit Application"}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}