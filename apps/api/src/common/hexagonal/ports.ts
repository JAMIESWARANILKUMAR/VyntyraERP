export interface QueryPort<TInput, TOutput> {
  execute(input: TInput): Promise<TOutput>;
}

export interface CommandPort<TInput, TOutput> {
  execute(input: TInput): Promise<TOutput>;
}
