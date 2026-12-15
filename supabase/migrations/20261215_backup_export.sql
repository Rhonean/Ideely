-- Wekelijkse versleutelde back-up van samenvattingen en verdiepingen.
-- Versleuteld met de openbare sleutel 'Ideely backup'; alleen de eigenaar van de privésleutel kan hem openen.
create or replace function public.backup_export()
returns text language sql security definer set search_path = '' as $fn$
  select extensions.armor(extensions.pgp_pub_encrypt(
    json_build_object(
      'exported_at', now(),
      'summaries', (select coalesce(json_agg(s order by s.id), '[]'::json) from public.summaries s),
      'deep', (select coalesce(json_agg(d order by d.key), '[]'::json) from public.deep d)
    )::text,
    extensions.dearmor($key$-----BEGIN PGP PUBLIC KEY BLOCK-----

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
AbAgGConaSZa1jypux8lCcWf3SM=
=HPyZ
-----END PGP PUBLIC KEY BLOCK-----$key$),
    'compress-algo=2, cipher-algo=aes256'))
$fn$;
revoke all on function public.backup_export() from public;
grant execute on function public.backup_export() to anon;

-- Opruimen: hulpfunctie voor de langere kaarten is niet meer nodig.
revoke execute on function public.expanded_handwritten() from anon, authenticated, public;
