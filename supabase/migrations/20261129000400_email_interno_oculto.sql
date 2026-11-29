-- Quem se cadastra sem e-mail usa um endereço interno <usuario>@sem-email.wbc.invalid
-- só para o login. Ele nunca deve aparecer na ficha do aluno.
-- A ficha podia herdar esse endereço pelo gatilho do papel (sincronizar_ficha_aluno).

CREATE OR REPLACE FUNCTION public.limpar_email_interno_aluno()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  IF NEW.email ILIKE '%@sem-email.wbc.invalid' THEN
    NEW.email := NULL;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_limpar_email_interno_aluno ON public.alunos;
CREATE TRIGGER trg_limpar_email_interno_aluno
  BEFORE INSERT OR UPDATE OF email ON public.alunos
  FOR EACH ROW EXECUTE FUNCTION public.limpar_email_interno_aluno();

-- Corrige as fichas que já ficaram com o endereço interno.
UPDATE public.alunos SET email = NULL WHERE email ILIKE '%@sem-email.wbc.invalid';
