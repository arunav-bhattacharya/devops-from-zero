#!/usr/bin/perl
# A very small mail program. It prints the email, and it sends nothing.
# The shop asks for one email:  GET /mail/ORDER/ADDRESS
# The program reads the order in the database DB_HOST.
use strict;
use IO::Socket::INET;
my ($shop, $db) = @ENV{"SHOP_ENV", "DB_HOST"};
my $door = IO::Socket::INET->new(LocalPort => 80, Listen => 5, ReuseAddr => 1) or die $!;
$SIG{TERM} = sub { exit };
while (my $c = $door->accept) {
  my $ask = <$c>;
  while (<$c>) { last if /^\r?$/ }
  my ($order, $to) = $ask =~ m{^GET /mail/(\d+)/([\w.@+-]+)};
  my $sql = "select name, item from orders where number = " . ($order || 0);
  open my $q, "-|", "psql", "-h", $db, "-U", "postgres", "-AtF|", "-c", $sql;
  my ($name, $item) = split /\|/, <$q> // "";
  $to = 'test-inbox@example.com' if $shop ne "prod";    # a test must not write to customers
  my $mail = $name ? "To: $to\nThank you, $name, for your order $order:\n$item" : "No order $order\n";
  print $c "HTTP/1.0 200 OK\r\nContent-Type: text/plain\r\n\r\n$mail";
  close $c;
}
